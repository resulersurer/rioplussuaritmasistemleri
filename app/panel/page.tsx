import type { Metadata } from 'next';
import { ArrowLeft, Bell, CalendarCheck, LogOut, Search, Users } from 'lucide-react';
import Link from 'next/link';
import { Brand } from '../brand';
import { isAdmin } from '../../lib/auth';
import { db, todayInTurkey } from '../../lib/db';
import { recordChange, saveCustomer, signIn, signOut } from './actions';

export const metadata: Metadata = {
  title: 'Yönetim paneli | Rio Plus',
  robots: { index: false, follow: false },
};

type CustomerSummary = Pick<Customer, 'id' | 'name' | 'phone' | 'device' | 'due_on'>;

type Customer = {
  id: string; name: string; phone: string; address: string; device: string;
  installed_on: string; due_on: string; last_service_on: string | null;
};

const messages: Record<string, string> = {
  giris: 'Giriş yapılamadı. Yönetici parolasını ve panel yapılandırmasını kontrol edin.',
  gecersiz: 'Lütfen müşteri bilgilerini ve kurulum tarihini kontrol edin.',
  tarih: 'Değişim tarihi, kurulum gününde veya sonrasında ve varsa son değişimden sonra olmalıdır.',
  bakim: 'Filtre değişimi kaydedildi. Sonraki bakım tarihi güncellendi.',
  kaydedildi: 'Müşteri kaydedildi.',
};

function dateLabel(date: string) {
  return new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(date));
}

function CustomerForm({ customer, today }: {customer?: Customer; today: string}) {
  return <form action={saveCustomer} className="form-grid">
    {customer && <input type="hidden" name="id" value={customer.id} />}
    <label>Ad soyad<input name="name" required maxLength={120} defaultValue={customer?.name} /></label>
    <label>Telefon<input name="phone" type="tel" required maxLength={40} defaultValue={customer?.phone} /></label>
    <label>Cihaz / model<input name="device" required maxLength={120} defaultValue={customer?.device} /></label>
    <label>Kurulum tarihi<input name="installed_on" type="date" required min="1900-01-01" max={today} defaultValue={customer?.installed_on ?? today} readOnly={!!customer} /></label>
    <label className="wide">Adres<textarea name="address" rows={2} maxLength={500} defaultValue={customer?.address} /></label>
    <div className="wide"><button className="button" type="submit">Müşteriyi kaydet</button></div>
  </form>;
}

export default async function Panel({ searchParams }: {searchParams: Promise<{ [key: string]: string | string[] | undefined }>}) {
  const params = await searchParams;
  const status = typeof params.durum === 'string' && Object.hasOwn(messages, params.durum) ? messages[params.durum] : '';
  const admin = await isAdmin();

  return <>
    <header className="site-header"><div className="wrap nav">
      <Brand />
      {admin ? <form action={signOut}><button className="button button-outline button-small"><LogOut size={16} /> Çıkış yap</button></form>
        : <Link className="button button-outline button-small" href="/"><ArrowLeft size={16} /> Ana sayfa</Link>}
    </div></header>
    {admin ? <Dashboard params={params} status={status} /> :
      <main className="login panel-card">
        <span className="service-icon"><Users size={22} /></span>
        <h1>Yönetim paneli</h1>
        <p>Müşteri ve filtre bakım kayıtlarına erişmek için giriş yapın.</p>
        {status && <p className="notice" role="alert">{status}</p>}
        {!process.env.ADMIN_PASSWORD && <p className="notice">Yönetici girişi henüz yapılandırılmadı.</p>}
        <form action={signIn} className="login-form">
          <label>Yönetici parolası<input name="password" type="password" required autoComplete="current-password" /></label>
          <button className="button" type="submit">Giriş yap</button>
        </form>
      </main>}
  </>;
}

async function Dashboard({ params, status }: {params: Awaited<Parameters<typeof Panel>[0]['searchParams']>; status: string}) {
  if (!process.env.DATABASE_URL) return <main className="wrap dashboard"><h1>Müşteri paneli</h1><p className="notice">Neon bağlantısı henüz yapılandırılmadı.</p></main>;

  const sql = db();
  const today = todayInTurkey();
  const search = typeof params.q === 'string' ? params.q.trim().slice(0, 120) : '';
  const selected = typeof params.musteri === 'string' && /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(params.musteri) ? params.musteri : null;

  const [customerRows, reminderRows, selection, history] = await Promise.all([
    sql`SELECT id, name, phone, device, due_on::text
        FROM customers WHERE strpos(lower(name), lower(${search})) > 0
          OR strpos(phone, ${search}) > 0 OR strpos(lower(device), lower(${search})) > 0
        ORDER BY name, id`,
    sql`SELECT c.id, c.name, c.phone, c.device, c.due_on::text
        FROM filter_reminders r JOIN customers c ON c.id = r.customer_id AND c.due_on = r.due_on
        ORDER BY c.due_on, c.name`,
    selected ? sql`SELECT id, name, phone, device, address, installed_on::text, last_service_on::text, due_on::text
                   FROM customers WHERE id = ${selected}` : [],
    selected ? sql`SELECT changed_on::text FROM filter_changes WHERE customer_id = ${selected} ORDER BY changed_on DESC` : [],
  ]);
  const customers = customerRows as CustomerSummary[];
  const reminders = reminderRows as CustomerSummary[];
  const customer = (selection as Customer[])[0];

  return <main className="wrap dashboard">
    <div className="dashboard-heading"><div><h1>Müşteri paneli</h1><p>Müşterilerinizi ve filtre bakım tarihlerini takip edin.</p></div>
      <a className="button" href="#kayit">Yeni müşteri</a></div>
    {status && <p className="notice" role="status">{status}</p>}
    <section className="panel-card" aria-labelledby="reminders-title">
      <h2 id="reminders-title"><Bell size={21} /> Bakım bildirimleri <span className="count">{reminders.length}</span></h2>
      {reminders.length ? <ul className="reminders">
        {reminders.map(item => <li key={item.id}><Link href={`/panel?musteri=${item.id}#detay`}>{item.name}</Link><span>Filtre değişim zamanı geldi · {dateLabel(item.due_on)}</span></li>)}
      </ul> : <p>Bekleyen bakım bildirimi yok.</p>}
    </section>
    {customer && <section className="panel-card" id="detay">
      <div className="detail-heading"><h2>{customer.name}</h2><Link href="/panel">Kaydı kapat</Link></div>
      <CustomerForm customer={customer} today={today} />
      <div className="service-record">
        <h3><CalendarCheck size={19} /> Filtre bakımı</h3>
        <p>Sonraki bakım tarihi <strong>{dateLabel(customer.due_on)}</strong></p>
        <form action={recordChange} className="inline-form">
          <input name="id" type="hidden" value={customer.id} />
          <label>Değişim tarihi<input name="changed_on" type="date" min={customer.installed_on} max={today} defaultValue={today} required /></label>
          <button className="button" type="submit">Filtre değişimini kaydet</button>
        </form>
        {history.length > 0 && <details><summary>Filtre değişim geçmişi</summary><ul>{history.map(entry => <li key={entry.changed_on}>{dateLabel(entry.changed_on)}</li>)}</ul></details>}
      </div>
    </section>}
    <section className="panel-card">
      <h2><Users size={21} /> Müşteriler</h2>
      <form className="inline-form search-form" action="/panel">
        <label><span className="sr-only">Müşteri ara</span><input name="q" defaultValue={search} placeholder="Ad, telefon veya cihaz ara" maxLength={120} /></label>
        <button className="button button-outline" type="submit"><Search size={17} /> Ara</button>
      </form>
      {customers.length ? <div className="table-scroll"><table>
        <thead><tr><th>Müşteri</th><th>Telefon</th><th>Cihaz</th><th>Bakım tarihi</th></tr></thead>
        <tbody>{customers.map(item => <tr key={item.id}><td><Link href={`/panel?musteri=${item.id}#detay`}>{item.name}</Link></td><td>{item.phone}</td><td>{item.device}</td><td><span className={item.due_on <= today ? 'overdue' : undefined}>{dateLabel(item.due_on)}</span></td></tr>)}</tbody>
      </table></div> : <p>{search ? 'Aramanıza uyan müşteri bulunamadı.' : 'Henüz müşteri kaydı yok.'}</p>}
    </section>
    <section className="panel-card" id="kayit"><h2>Yeni müşteri kaydı</h2><CustomerForm today={today} /></section>
  </main>;
}
