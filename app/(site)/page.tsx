import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Headset, MapPin, MessageCircle, Phone, Plus } from 'lucide-react';
import { Hero } from './hero';
import { ProductGrid, products } from './products';
import { ArticleGrid } from './articles';
import { address, callLink, mapLink, messageLink, phoneLabel } from './contact';

const questions = [
  ['Cihaz seçimi için hangi bilgileri paylaşmalıyım?', 'Günlük su tüketiminizi, mutfak dolabının iç ölçülerini ve mevcut su bağlantısının fotoğrafını paylaşabilirsiniz. Varsa su analiz raporunuz da seçiminizi kolaylaştırır.'],
  ['Filtre değişimi ne zaman yapılır?', 'Kurulumdan veya son filtre değişiminden altı ay sonra servis ekibimiz bir bakım hatırlatması alır. Her parçanın değişim zamanı için üreticinin önerilerini ve kullanım miktarını dikkate alırız.'],
  ['Mevcut cihazım için yedek filtre alabilir miyim?', 'Cihaz modelini ve mevcut filtrelerin etiketlerini WhatsApp üzerinden gönderin. Ölçü ve bağlantı tipine göre uygun parçaları kontrol edelim.'],
  ['Nasıl servis randevusu alabilirim?', 'Servis talebi sayfasında aradığınız hizmeti seçip WhatsApp mesajını gönderin veya bizi arayın. Tarih ve saati ekibimizle görüşerek netleştirebilirsiniz.'],
];

export default function Home() {
  return <>
    <Hero />
    <section className="shop-wrap section-space showcase" id="urunler">
      <div className="section-heading">
        <h2>Ürün vitrini</h2>
        <Link className="text-link" href="/urunler">Tüm ürünler <ArrowRight size={19} /></Link>
      </div>
      <ProductGrid items={products.slice(0, 4)} />
    </section>
    <section id="bakim" className="shop-wrap section-space service-highlight">
      <Image src="/gorseller/servis.webp" width={619} height={619} alt="Rio Plus su arıtma cihazına yeni filtre takılması" />
      <div>
        <h2>Filtre değişimi ve teknik servis</h2>
        <p>Cihazınızın modelini veya filtre etiketinin fotoğrafını paylaşın. Uygun filtreyi belirleyip bakım randevunuzu planlayalım.</p>
        <div className="actions">
          <Link href="/servis#talep" className="action"><Headset size={19} /> Servis Talebi</Link>
          <Link href="/urunler?kategori=filtreler" className="text-link">Filtreleri incele <ArrowRight size={17} /></Link>
        </div>
      </div>
    </section>
    <section className="shop-wrap section-space">
      <div className="section-heading">
        <h2>Rio Plus Blog</h2>
        <Link className="text-link" href="/blog">Tüm yazılar <ArrowRight size={19} /></Link>
      </div>
      <ArticleGrid />
    </section>
    <section className="shop-wrap section-space faq">
      <h2>Sık sorulan sorular</h2>
      <div>{questions.map(([question, answer]) => <details key={question}>
        <summary>{question}<Plus aria-hidden="true" size={20} /></summary>
        <p>{answer}</p>
      </details>)}</div>
    </section>
    <section id="iletisim" className="shop-wrap section-space location" aria-labelledby="location-title">
      <div>
        <h2 id="location-title">Konum ve iletişim</h2>
        <a href={mapLink} target="_blank" rel="noopener noreferrer"><MapPin size={21} />{address}</a>
        <a href={callLink}><Phone size={19} />{phoneLabel}</a>
        <a href={messageLink('Merhaba, Rio Plus ürünleri hakkında bilgi almak istiyorum.')} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={20} />WhatsApp’tan yazın
        </a>
        <a className="text-link" href={mapLink} target="_blank" rel="noopener noreferrer">
          Yandex Haritalar’da aç <ArrowUpRight size={17} />
        </a>
      </div>
      <iframe title="Yandex Haritalar’da Rio Plus Su Arıtma konumu"
        src="https://yandex.ru/map-widget/v1/?ll=28.863640%2C41.018607&pt=28.863640%2C41.018607%2Cpm2blm&z=17&lang=tr_TR"
        loading="lazy" allowFullScreen />
    </section>
  </>;
}
