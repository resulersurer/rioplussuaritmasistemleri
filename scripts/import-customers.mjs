import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { neon } from '@neondatabase/serverless';

function normalizePhone(value) {
  let number = value.replace(/[^0-9]/g, '');
  if (number.startsWith('00')) number = number.slice(2);
  if (/^0\d{10}$/.test(number)) number = `90${number.slice(1)}`;
  if (/^\d{10}$/.test(number)) number = `90${number}`;
  return /^90[1-9]\d{9}$/.test(number) ? `+${number}` : null;
}

function normalizedName(name) {
  return name.normalize('NFC').toLocaleLowerCase('tr').replace(/\s+/g, ' ').trim();
}

function key(name, phone) {
  return `${normalizedName(name)}\0${phone}`;
}

function importId(identity) {
  const digest = createHash('sha256').update(`rio-plus-vcf:${identity}`).digest('hex');
  return `${digest.slice(0, 8)}-${digest.slice(8, 12)}-8${digest.slice(13, 16)}-8${digest.slice(17, 20)}-${digest.slice(20, 32)}`;
}

function parseCards(input) {
  const cards = [...input.replace(/\r?\n[ \t]/g, '').matchAll(/^BEGIN:VCARD\r?\n([\s\S]*?)^END:VCARD\r?$/gim)];
  if (!cards.length) throw new Error('Dosyada vCard kaydı bulunamadı.');

  const records = new Map();
  let skipped = 0;
  let duplicates = 0;
  for (const [, card] of cards) {
    const fields = new Map();
    for (const line of card.split(/\r?\n/)) {
      const separator = line.indexOf(':');
      if (separator === -1) continue;
      const name = line.slice(0, separator).split(';')[0].split('.').at(-1).toUpperCase();
      const values = fields.get(name) ?? [];
      values.push(line.slice(separator + 1).trim());
      fields.set(name, values);
    }
    const name = fields.get('FN')?.[0]?.replace(/\\([,;\\])/g, '$1').replace(/\\n/gi, ' ').trim();
    const phone = fields.get('TEL')?.map(normalizePhone).find(Boolean);
    if (!name || name.length > 120 || !phone) {
      skipped++;
      continue;
    }
    const identity = key(name, phone);
    if (records.has(identity)) {
      duplicates++;
      continue;
    }
    records.set(identity, { id: importId(identity), name, phone });
  }
  return { records, total: cards.length, skipped, duplicates };
}

async function main() {
  const [path, mode] = process.argv.slice(2);
  if (!path || (mode && mode !== '--apply')) throw new Error('Kullanım: node scripts/import-customers.mjs DOSYA [--apply]');
  const { records, total, skipped, duplicates } = parseCards(await readFile(path, 'utf8'));
  console.log(JSON.stringify({ cards: total, eligible: records.size, duplicates, invalid: skipped }));
  if (mode !== '--apply') return;
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL gerekli.');

  const sql = neon(process.env.DATABASE_URL);
  const existing = await sql`SELECT name, phone FROM customers`;
  for (const { name, phone } of existing) records.delete(key(name, normalizePhone(phone)));
  const inserted = await sql`
    INSERT INTO customers (id, name, phone, device)
    SELECT id, name, phone, '' FROM jsonb_to_recordset(${JSON.stringify([...records.values()])}::jsonb)
      AS entry(id uuid, name text, phone text)
    ON CONFLICT (id) DO NOTHING
    RETURNING id
  `;
  console.log(JSON.stringify({ inserted: inserted.length }));
}

main().catch(error => {
  console.error(error.code ? `Aktarım başarısız (${error.code}).` : 'Aktarım başarısız. Dosya yolunu ve bağlantı ayarını kontrol edin.');
  process.exitCode = 1;
});
