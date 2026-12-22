import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { address, mapLink } from '../contact';

export const metadata = {
  title: 'Hakkımızda | Rio Plus',
  description: 'İstanbul Güngören’de Rio Plus su arıtma mağazasını ve servis hizmetlerini tanıyın.',
};

export default function About() {
  return <div className="shop-wrap inner-page">
    <div className="two-col about">
      <div>
        <h1>Rio Plus hakkında</h1>
        <p>İstanbul Güngören’deki mağazamızda ev tipi su arıtma cihazları, filtreler ve arıtma muslukları sunuyoruz. Cihazınızı seçerken evdeki su kullanımınızı ve mutfağınızın ölçülerini birlikte değerlendiriyoruz.</p>
        <p>Kurulum sonrasında cihaz bilgilerinizi ve filtre değişim tarihlerini servis kaydınızda takip ediyoruz. Mevcut cihazınızın filtresini yenilemek isterseniz, model etiketinin fotoğrafıyla da bize ulaşabilirsiniz.</p>
        <h2>Mağazamızı ziyaret edin</h2>
        <p><a href={mapLink} target="_blank" rel="noopener noreferrer">{address}</a></p>
        <Link className="text-link" href="/#iletisim">İletişim ve harita <ArrowRight size={17} /></Link>
      </div>
      <div className="gallery">
        <Image src="/gorseller/modeller.webp" width={960} height={1280} alt="Güngören mağazasındaki cihaz ve filtre seçenekleri" preload />
        <Image src="/gorseller/magaza.webp" width={960} height={1280} alt="Rio Plus mağazasında filtre sergisi" />
        <Image src="/gorseller/vitrin.webp" width={960} height={1280} alt="Mağazadaki su arıtma cihazları" />
      </div>
    </div>
  </div>;
}
