import Image from 'next/image';
import { Phone } from 'lucide-react';
import { ProductGrid, products } from '../products';
import { callLink, messageLink, phoneLabel } from '../contact';
import { ServiceRequest } from './request';

export const metadata = {
  title: 'Servis ve Bakım | Rio Plus',
  description: 'Su arıtma cihazınız için kurulum, filtre değişimi, periyodik bakım veya arıza tespiti talep edin.',
};

export default function ServicePage() {
  return <div className="shop-wrap inner-page">
    <div className="two-col support">
      <section>
        <h1>Servis ve bakım</h1>
        <p>Kurulum, arıza tespiti ve filtre değişimi için bizi arayın veya WhatsApp üzerinden randevu isteyin.</p>
        <a className="text-link" href={callLink}><Phone size={19} /> {phoneLabel}</a>
        <Image className="photo" src="/gorseller/servis.webp" alt="Arıtma cihazında filtre bağlantısı" width={619} height={619} />
      </section>
      <ServiceRequest messageUrl={messageLink('')} />
    </div>
    <section className="section-space">
      <h2>Filtre ve bakım ürünleri</h2>
      <ProductGrid items={products.filter(item => item.category === 'filtreler')} />
    </section>
  </div>;
}
