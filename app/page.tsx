import { ArrowDown, ArrowRight, CalendarCheck, Droplets, Phone, Wrench } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Brand } from './brand';

const services = [
  { icon: Droplets, title: 'Su arıtma sistemleri', text: 'Mutfağınıza, günlük su tüketiminize ve kullanım alışkanlıklarınıza uygun bir sistem seçin.' },
  { icon: Wrench, title: 'Kurulum ve servis', text: 'Cihazınızın kurulumu ve kullanım sırasında ihtiyaç duyduğunuz servis için destek alın.' },
  { icon: CalendarCheck, title: 'Filtre değişimi', text: 'Filtre bakım tarihinizi planlayın ve değişim zamanı geldiğinde servis desteği alın.' },
];

export default function Home() {
  const phone = process.env.CONTACT_PHONE;
  return <>
    <header className="site-header">
      <div className="wrap nav">
        <Brand />
        <nav aria-label="Ana menü"><a href="#hizmetler">Hizmetler</a><a href="#bakim">Filtre bakımı</a>{phone && <a href="#iletisim">İletişim</a>}</nav>
        <Link className="button button-outline button-small" href="/panel">Yönetim paneli <ArrowRight size={15} /></Link>
      </div>
    </header>
    <main className="wrap landing">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span /> RİO PLUS SU ARITMA SİSTEMLERİ</div>
          <h1>Mutfağınızda<br /><em>arıtılmış su.</em></h1>
          <p>Ev tipi su arıtma sistemleri, kurulum ve filtre bakım hizmetleri.</p>
          <a className="button" href="#hizmetler">Hizmetleri inceleyin <ArrowDown size={17} /></a>
        </div>
        <div className="hero-visual"><Image src="/rio-hero.webp" alt="Mutfak tezgâhında su bardağı ve arıtma musluğu" fill preload sizes="(max-width: 760px) 92vw, 52vw" /></div>
      </section>
      <section id="hizmetler" className="services section">
        <h2>Kurulumdan filtre bakımına</h2>
        <div className="service-grid">
          {services.map(({icon: Icon, title, text}) => <article key={title} className="service">
            <span className="service-icon"><Icon size={23} /></span>
            <h3>{title}</h3><p>{text}</p>
          </article>)}
        </div>
      </section>
      <section id="bakim" className="maintenance section">
        <div className="maintenance-icon"><CalendarCheck size={35} /></div>
        <div><h2>Filtre bakım zamanı</h2><p>Rio Plus, bakım takviminizi kurulum veya son filtre değişim tarihinden itibaren takip eder.</p></div>
        {phone && <a id="iletisim" className="button" href={`tel:${phone}`}><Phone size={17} /> Servisi arayın</a>}
      </section>
    </main>
    <footer className="wrap footer"><Brand /><span>Rio Plus Su Arıtma Sistemleri</span>{phone && <a href={`tel:${phone}`}>{phone}</a>}</footer>
  </>;
}
