import { neon } from '@neondatabase/serverless';

export function db() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL eksik.');
  return neon(url);
}

export function todayInTurkey() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Istanbul' }).format(new Date());
}

export async function createReminders() {
  const sql = db();
  const inserted = await sql`
    INSERT INTO filter_reminders (customer_id, due_on)
    SELECT id, due_on FROM customers WHERE due_on <= ${todayInTurkey()}::date
    ON CONFLICT DO NOTHING
    RETURNING customer_id
  `;
  return inserted.length;
}
