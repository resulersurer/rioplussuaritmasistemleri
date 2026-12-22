import type { Metadata } from 'next';
import { ArrowLeft, Bell, CalendarCheck, LayoutDashboard, LogOut, Pencil, Plus, Search, Users, Wallet } from 'lucide-react';
import Link from 'next/link';
import { Brand } from '../brand';
import { isAdmin } from '../../lib/auth';
import { db, todayInTurkey } from '../../lib/db';
import { CashCards, Finance, cashTotals, dateLabel } from './finance';
import { recordChange, saveCustomer, signIn, signOut } from './actions';

export const metadata: Metadata = {
  title: 'Yönetim paneli | Rio Plus',
  robots: { index: false, follow: false },
};

type CustomerSummary = Pick<Customer, 'id' | 'name' | 'phone' | 'device' | 'due_on'>;

type Customer = {
  id: string; name: string; phone: string; address: string; device: string;
  installed_on: string | null; due_on: string | null; last_service_on: string | null;
};

const messages: Record<string, string> = {
  giris: 'Giriş yapılamadı. Yönetici parolasını ve panel yapılandırmasını kontrol edin.',
  gecersiz: 'Lütfen müşteri bilgilerini ve kurulum tarihini kontrol edin.',
  tarih: 'Değişim tarihi, kurulum gününde veya sonrasında ve varsa son değişimden sonra olmalıdır.',
  bakim: 'Filtre değişimi kaydedildi. Sonraki bakım tarihi güncellendi.',
  kaydedildi: 'Müşteri kaydedildi.',
  'finans-hata': 'Hareket bilgilerini ve tutarı kontrol edin.',
  'hareket-kaydedildi': 'Kasa hareketi kaydedildi.',
  'hareket-iptal': 'Hareket iptal edildi ve bakiyeden çıkarıldı.',
};

function CustomerForm({ customer, today }: {customer?: Customer; today: string}) {
  return <form action={saveCustomer} className="form-grid">
    {customer && <input type="hidden" name="id" value={customer.id} />}
    <label>Ad soyad<input name="name" required maxLength={120} defaultValue={customer?.name} /></label>
    <label>Telefon<input name="phone" type="tel" required maxLength={40} defaultValue={customer?.phone} /></label>
    <label>Cihaz / model<input name="device" required={!customer} maxLength={120} defaultValue={customer?.device} /></label>
    <label>Kurulum tarihi<input name="installed_on" type="date" required={!customer} min="1900-01-01" max={today} defaultValue={customer ? customer.installed_on ?? undefined : today} readOnly={!!customer?.installed_on} /></label>
    <label className="wide">Adres<textarea name="address" rows={2} maxLength={500} defaultValue={customer?.address} /></label>
    <div className="wide"><button className="button" type="submit">Müşteriyi kaydet</button></div>
  </form>;
}

export default async function Panel({ searchParams }: {searchParams: Promise<{ [key: string]: string | string[] | undefined }>}) {
  const params = await searchParams;
  const status = typeof params.durum === 'string' && Object.hasOwn(messages, params.durum) ? messages[params.durum] : '';
  const admin = await isAdmin();

  if (admin) return <Dashboard params={params} status={status} />;

  return <>
    <header className="site-header"><div className="wrap nav">
      <Brand />
      <Link className="button button-outline button-small" href="/"><ArrowLeft size={16} /> Ana sayfa</Link>
    </div></header>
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
      </main>
  </>;
}

const menus = [
  { id: 'ozet', name: 'Genel bakış', icon: LayoutDashboard },
  { id: 'musteriler', name: 'Müşteri kayıtları', icon: Users },
  { id: 'bakim', name: 'Bakım takvimi', icon: CalendarCheck },
  { id: 'bildirimler', name: 'Bildirimler', icon: Bell },
  { id: 'finans', name: 'Kasa ve finans', icon: Wallet },
] as const;

type Params = Awaited<Parameters<typeof Panel>[0]['searchParams']>;

function customerLink(id: string) {
  return `/panel?menu=musteriler&musteri=${id}#detay`;
}

async function Dashboard({ params, status }: {params: Params; status: string}) {
  const current = menus.find(menu => menu.id === params.menu) ?? (params.musteri ? menus[1] : menus[0]);
  const today = todayInTurkey();

  return <div className="crm-shell">
    <aside className="crm-sidebar">
      <Brand />
      <nav aria-label="Yönetim menüsü">{menus.map(({id, name, icon: Icon}) =>
        <Link key={id} href={id === 'ozet' ? '/panel' : `/panel?menu=${id}`} aria-current={current.id === id ? 'page' : undefined}>
          <Icon size={18} />{name}
        </Link>
      )}</nav>
      <form action={signOut}><button className="crm-signout"><LogOut size={17} /> Çıkış yap</button></form>
    </aside>
    <div className="crm-workspace">
      <header className="crm-topbar"><span>Rio Plus Yönetim</span><time dateTime={today}>{dateLabel(today)}</time></header>
      <main className="crm-main">
        <div className="dashboard-heading"><h1>{current.name}</h1>
          {(current.id === 'ozet' || current.id === 'musteriler') && <Link className="button" href="/panel?menu=musteriler#kayit"><Plus size={17} /> Yeni müşteri</Link>}
        </div>
        {status && <p className="notice" role="status">{status}</p>}
        {!process.env.DATABASE_URL ? <p className="notice">Neon bağlantısı henüz yapılandırılmadı.</p> : <>
          {current.id === 'ozet' && <Overview today={today} />}
          {current.id === 'musteriler' && <Customers params={params} today={today} />}
          {current.id === 'bakim' && <Maintenance today={today} />}
          {current.id === 'bildirimler' && <Notifications />}
          {current.id === 'finans' && <Finance today={today} period={typeof params.donem === 'string' ? params.donem : undefined} />}
        </>}
      </main>
    </div>
  </div>;
}

async function Overview({ today }: {today: string}) {
  const sql = db();
  const [totals, [counts], upcoming] = await Promise.all([
    cashTotals(today.slice(0, 7)),
    sql`SELECT count(*)::text AS customers, count(*) FILTER (WHERE due_on <= ${today}::date)::text AS due FROM customers`,
    sql`SELECT id, name, device, due_on::text FROM customers WHERE due_on IS NOT NULL ORDER BY due_on, name, id LIMIT 6`,
  ]);
  return <>
    <section className="crm-section"><div className="detail-heading"><h2>Bu ayın finans özeti</h2><Link href="/panel?menu=finans">Kasayı görüntüle</Link></div><CashCards totals={totals} /></section>
    <div className="crm-overview-grid">
      <section className="panel-card crm-operations"><h2>Operasyon özeti</h2>
        <Link href="/panel?menu=musteriler"><Users size={18} /> Kayıtlı müşteriler <strong>{counts.customers}</strong></Link>
        <Link href="/panel?menu=bakim"><CalendarCheck size={18} /> Bakım zamanı gelenler <strong>{counts.due}</strong></Link>
      </section>
      <section className="panel-card"><h2>Bakım öncelikleri</h2><MaintenanceTable rows={upcoming as CustomerSummary[]} today={today} /></section>
    </div>
  </>;
}

function MaintenanceTable({ rows, today }: {rows: CustomerSummary[]; today: string}) {
  return rows.length ? <div className="table-scroll"><table>
    <thead><tr><th>Müşteri</th><th>Cihaz</th><th>Bakım tarihi</th><th>Durum</th></tr></thead>
    <tbody>{rows.map(item => <tr key={item.id}><td><Link href={customerLink(item.id)}>{item.name}</Link></td><td>{item.device || '—'}</td><td>{item.due_on ? dateLabel(item.due_on) : 'Tarih eksik'}</td><td><span className={`crm-badge ${item.due_on && item.due_on <= today ? 'overdue' : ''}`}>{item.due_on && item.due_on < today ? 'Gecikti' : item.due_on === today ? 'Bugün' : 'Planlı'}</span></td></tr>)}</tbody>
  </table></div> : <p>Takvimde bakım kaydı yok.</p>;
}

async function Maintenance({ today }: {today: string}) {
  const sql = db();
  const rows = await sql`SELECT id, name, device, due_on::text FROM customers WHERE due_on IS NOT NULL ORDER BY due_on, name, id`;
  return <section className="panel-card"><h2>Filtre bakım takvimi</h2><MaintenanceTable rows={rows as CustomerSummary[]} today={today} /></section>;
}

async function Notifications() {
  const sql = db();
  const rows = await sql`SELECT c.id, c.name, c.phone, c.due_on::text, (r.created_at AT TIME ZONE 'Europe/Istanbul')::date::text AS created_on
    FROM filter_reminders r JOIN customers c ON c.id = r.customer_id AND c.due_on = r.due_on
    ORDER BY c.due_on, c.name`;
  return <section className="panel-card"><h2>Bekleyen bakım bildirimleri <span className="count">{rows.length}</span></h2>
    {rows.length ? <ul className="reminders">{rows.map(item => <li key={item.id}>
      <Link href={customerLink(item.id)}>{item.name}</Link>
      <span>Filtre değişim zamanı geldi · {item.due_on ? dateLabel(item.due_on) : 'Tarih eksik'}</span><span>Bildirim · {dateLabel(item.created_on)}</span>
    </li>)}</ul> : <p>Bekleyen bakım bildirimi yok.</p>}
  </section>;
}

async function Customers({ params, today }: {params: Params; today: string}) {
  const sql = db();
  const search = typeof params.q === 'string' ? params.q.trim().slice(0, 120) : '';
  const selected = typeof params.musteri === 'string' && /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(params.musteri) ? params.musteri : null;
  const [customerRows, selection, history] = await Promise.all([
    sql`SELECT id, name, phone, device, due_on::text FROM customers
      WHERE strpos(lower(name), lower(${search})) > 0 OR strpos(phone, ${search}) > 0 OR strpos(lower(device), lower(${search})) > 0
      ORDER BY name, id`,
    selected ? sql`SELECT id, name, phone, address, device, installed_on::text, due_on::text, last_service_on::text
      FROM customers WHERE id = ${selected}` : [],
    selected ? sql`SELECT changed_on::text FROM filter_changes WHERE customer_id = ${selected} ORDER BY changed_on DESC` : [],
  ]);
  const customers = customerRows as CustomerSummary[];
  const customer = (selection as Customer[])[0];

  return <>
    {customer && <section className="panel-card" id="detay">
      <div className="detail-heading"><h2>{customer.name}</h2><Link href="/panel?menu=musteriler">Kaydı kapat</Link></div>
      <CustomerForm customer={customer} today={today} />
      <div className="service-record">
        <h3><CalendarCheck size={19} /> Filtre bakımı</h3>
        <p>Sonraki bakım tarihi <strong>{customer.due_on ? dateLabel(customer.due_on) : 'Tarih eksik'}</strong></p>
        {customer.installed_on ? <form action={recordChange} className="inline-form">
          <input name="id" type="hidden" value={customer.id} />
          <label>Değişim tarihi<input name="changed_on" type="date" min={customer.installed_on} max={today} defaultValue={today} required /></label>
          <button className="button" type="submit">Filtre değişimini kaydet</button>
        </form> : <p>Filtre bakımı için önce kurulum tarihini ekleyin.</p>}
        {history.length > 0 && <details><summary>Filtre değişim geçmişi</summary><ul>{history.map(entry => <li key={entry.changed_on}>{dateLabel(entry.changed_on)}</li>)}</ul></details>}
      </div>
    </section>}
    <section className="panel-card">
      <h2><Users size={21} /> Müşteriler</h2>
      <form className="inline-form search-form" action="/panel">
        <input type="hidden" name="menu" value="musteriler" />
        <label><span className="sr-only">Müşteri ara</span><input name="q" defaultValue={search} placeholder="Ad, telefon veya cihaz ara" maxLength={120} /></label>
        <button className="button button-outline" type="submit"><Search size={17} /> Ara</button>
      </form>
      {customers.length ? <div className="table-scroll"><table>
        <thead><tr><th>Müşteri</th><th>Telefon</th><th>Cihaz</th><th>Bakım tarihi</th><th>İşlem</th></tr></thead>
        <tbody>{customers.map(item => <tr key={item.id}>
          <td><Link href={customerLink(item.id)}>{item.name}</Link></td>
          <td>{item.phone}</td>
          <td>{item.device || '—'}</td>
          <td><span className={item.due_on && item.due_on <= today ? 'overdue' : undefined}>{item.due_on ? dateLabel(item.due_on) : 'Tarih eksik'}</span></td>
          <td><Link className="button button-outline button-small" href={customerLink(item.id)} aria-label={`${item.name} kaydını düzenle`}>
            <Pencil size={15} aria-hidden="true" /> Düzenle
          </Link></td>
        </tr>)}</tbody>
      </table></div> : <p>{search ? 'Aramanıza uyan müşteri bulunamadı.' : 'Henüz müşteri kaydı yok.'}</p>}
    </section>
    <section className="panel-card" id="kayit"><h2>Yeni müşteri kaydı</h2><CustomerForm today={today} /></section>
  </>;
}
