import Link from 'next/link';
import { LockKeyhole, MapPin, Phone } from 'lucide-react';
import { Brand } from '../brand';
import { address, callLink, mapLink, phoneLabel } from './contact';
import { Navigation } from './navigation';
import { categories } from './categories';
import '@fontsource-variable/manrope';
import './site.css';

export default function Site({ children }: { children: React.ReactNode }) {
  return <div className="store">
    <a href="#icerik" className="skip-nav">İçeriğe geç</a>
    <Navigation phoneLabel={phoneLabel} callLink={callLink} />
    <main id="icerik">{children}</main>
    <footer className="shop-footer">
      <div className="shop-wrap">
        <div className="foot-columns">
          <div><Brand /></div>
          <div>
            <h3>Ürünler</h3>
            {categories.map(category => <Link key={category.id} href={category.href}>{category.label}</Link>)}
          </div>
          <div>
            <h3>Rio Plus</h3>
            <Link href="/hakkimizda">Hakkımızda</Link>
            <Link href="/servis">Servis ve bakım</Link>
            <Link href="/blog">Blog</Link>
          </div>
          <div>
            <h3>İletişim</h3>
            <a href={callLink}><Phone size={17} />{phoneLabel}</a>
            <a href={mapLink} target="_blank" rel="noopener noreferrer"><MapPin size={18} />{address}</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} Rio Plus Su Arıtma Sistemleri</span>
          <Link href="/panel" prefetch={false}><LockKeyhole size={14} /> Yönetim paneli</Link>
        </div>
      </div>
    </footer>
  </div>;
}
