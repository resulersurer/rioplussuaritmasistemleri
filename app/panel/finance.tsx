import { randomUUID } from 'node:crypto';
import { ArrowDownLeft, ArrowUpRight, Wallet } from 'lucide-react';
import Link from 'next/link';
import { db } from '../../lib/db';
import { saveMovement, voidMovement } from './actions';

const currency = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' });
const methods: Record<string, string> = { cash: 'Nakit', transfer: 'Havale / EFT', card: 'Kart', other: 'Diğer' };

type Totals = { income: string; expense: string; balance: string };
type Movement = {
  id: string; kind: string; customer_id: string | null; customer_name: string | null;
  amount: string; occurred_on: string; description: string; method: string; voided: boolean;
};

export function dateLabel(date: string) {
  return new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(date));
}

export async function cashTotals(month: string | null) {
  const sql = db();
  const start = month ? `${month}-01` : null;
  const [row] = await sql`
    SELECT coalesce(sum(amount) FILTER (WHERE kind = 'income'), 0)::text AS income,
           coalesce(sum(amount) FILTER (WHERE kind = 'expense'), 0)::text AS expense,
           coalesce(sum(CASE WHEN kind = 'income' THEN amount ELSE -amount END), 0)::text AS balance
    FROM cash_movements WHERE voided_at IS NULL AND
      (${start}::date IS NULL OR (occurred_on >= ${start}::date AND occurred_on < ${start}::date + interval '1 month'))
  `;
  return row as Totals;
}

export function CashCards({ totals }: {totals: Totals}) {
  const cards = [
    { name: 'Toplam tahsilat', value: totals.income, icon: ArrowDownLeft, style: 'positive' },
    { name: 'Toplam gider', value: totals.expense, icon: ArrowUpRight, style: 'expense' },
    { name: 'Net bakiye', value: totals.balance, icon: Wallet, style: 'neutral' },
  ];
  return <div className="crm-cards">
    {cards.map(({name, value, icon: Icon, style}) => <article className="panel-card crm-metric" key={name}>
      <span className={`metric-icon ${style}`}><Icon size={20} /></span><div><span>{name}</span><strong>{currency.format(Number(value))}</strong></div>
    </article>)}
  </div>;
}

export async function Finance({ today, period }: {today: string; period?: string}) {
  const month = period === 'tumu' ? null :
    period && /^(?:19\d{2}|20\d{2}|[3-9]\d{3})-(?:0[1-9]|1[0-2])$/.test(period) && period <= today.slice(0, 7)
      ? period : today.slice(0, 7);
  const start = month ? `${month}-01` : null;
  const sql = db();
  const [totals, rows, customers] = await Promise.all([
    cashTotals(month),
    sql`SELECT m.id, m.kind, m.customer_id, c.name AS customer_name, m.amount::text,
      m.occurred_on::text, m.description, m.method, m.voided_at IS NOT NULL AS voided
      FROM cash_movements m LEFT JOIN customers c ON c.id = m.customer_id
      WHERE ${start}::date IS NULL OR (m.occurred_on >= ${start}::date AND m.occurred_on < ${start}::date + interval '1 month')
      ORDER BY m.occurred_on DESC, m.created_at DESC, m.id`,
    sql`SELECT id, name, phone FROM customers ORDER BY name, id`,
  ]);
  return <>
    <div className="crm-toolbar">
      <form className="inline-form" action="/panel">
        <input type="hidden" name="menu" value="finans" />
        <label>Ay<input name="donem" type="month" min="1900-01" max={today.slice(0, 7)} defaultValue={month ?? undefined} required /></label>
        <button className="button button-outline" type="submit">Filtrele</button>
        <Link className="button button-outline" href="/panel?menu=finans&donem=tumu">Tüm zamanlar</Link>
      </form>
      <a className="button" href="#hareket">Yeni hareket</a>
    </div>
    <CashCards totals={totals} />
    <section className="panel-card"><h2>Kasa hareketleri</h2>
      {!rows.length ? <p>Seçilen dönemde kasa hareketi yok.</p> : <div className="table-scroll"><table>
        <thead><tr><th>Tarih</th><th>Açıklama</th><th>Müşteri</th><th>Yöntem</th><th>Tutar</th><th>İşlem</th></tr></thead>
        <tbody>{(rows as Movement[]).map(row => <tr key={row.id}>
          <td>{dateLabel(row.occurred_on)}</td><td>{row.description}</td>
          <td>{row.customer_id ? <Link href={`/panel?menu=musteriler&musteri=${row.customer_id}`}>{row.customer_name}</Link> : '—'}</td>
          <td>{methods[row.method]}</td>
          <td className={row.voided ? 'voided-amount' : row.kind === 'income' ? 'income-amount' : 'expense-amount'}>
            {row.kind === 'income' ? '+' : '−'}{currency.format(Number(row.amount))}
          </td>
          <td>{row.voided ? 'İptal edildi' : <details className="void-action"><summary>İptal et</summary><form action={voidMovement}>
            <input type="hidden" name="id" value={row.id} />
            <button type="submit" className="button button-outline button-small">İptali onayla</button>
          </form></details>}</td>
        </tr>)}</tbody>
      </table></div>}
    </section>
    <section id="hareket" className="panel-card"><h2>Yeni kasa hareketi</h2>
      <form action={saveMovement} className="form-grid">
        <input name="id" type="hidden" value={randomUUID()} />
        <label>Hareket türü<select name="kind" required><option value="income">Tahsilat</option><option value="expense">Gider</option></select></label>
        <label>Tutar (TL)<input name="amount" inputMode="decimal" placeholder="0,00" required maxLength={13} /></label>
        <label>Tarih<input name="occurred_on" type="date" required min="1900-01-01" max={today} defaultValue={today} /></label>
        <label>Ödeme yöntemi<select name="method" required>{Object.entries(methods).map(([key, value]) => <option key={key} value={key}>{value}</option>)}</select></label>
        <label>Müşteri<select name="customer_id"><option value="">Müşteri seçilmedi</option>{customers.map(item => <option key={item.id} value={item.id}>{item.name} · {item.phone}</option>)}</select></label>
        <label>Açıklama<input name="description" required maxLength={180} placeholder="Örn. cihaz satışı veya filtre alımı" /></label>
        <div className="wide"><button className="button" type="submit">Hareketi kaydet</button></div>
      </form>
    </section>
  </>;
}
