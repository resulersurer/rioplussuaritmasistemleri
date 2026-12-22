'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Headset } from 'lucide-react';

const slides = [
  {
    title: 'Suyun en', accent: 'berrak hali.',
    text: 'Evinize uygun su arıtma cihazını seçin. Kurulumdan filtre değişimine kadar her adımda yanınızdayız.',
    path: 'mutfak', alt: 'Mutfak tezgâhında mavi şeritli beyaz Rio Plus cihazı ve su bardağı',
    action: 'Ürünleri İncele', href: '/urunler',
  },
  {
    title: 'Cihazınıza', accent: 'uygun filtre.',
    text: 'Kartuş ve hat tipi filtreleri karşılaştırın. Cihazınızın modeline uygun seti birlikte belirleyelim.',
    path: 'filtre-banner', alt: 'PP, UDF ve CTO kartuşlar ile hat tipi filtreler',
    action: 'Filtreleri İncele', href: '/urunler?kategori=filtreler',
  },
  {
    title: 'Mutfağınıza', accent: 'son dokunuş.',
    text: 'Arıtılmış su için musluk seçeneklerini keşfedin. Tezgâhınıza uygun rengi ve bağlantı tipini seçin.',
    path: 'batarya-banner', alt: 'Siyah mutfak bataryasından bardağa dolan su',
    action: 'Muslukları İncele', href: '/urunler?kategori=musluklar',
  },
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const startX = useRef(0);
  const slide = slides[index];
  function move(by: number) {
    setIndex(current => (current + by + slides.length) % slides.length);
  }

  return <section className="cover" aria-label="Rio Plus ürün grupları" aria-roledescription="Slayt gösterisi"
    onTouchStart={event => { startX.current = event.touches[0].clientX; }}
    onTouchEnd={event => {
      const dx = event.changedTouches[0].clientX - startX.current;
      if (Math.abs(dx) > 70) move(dx > 0 ? -1 : 1);
    }}>
    <div className="cover-art" key={slide.path}>
      <Image src={'/gorseller/' + slide.path + '.webp'} alt={slide.alt}
        fill sizes="(max-width: 740px) 180vw, 100vw" loading="eager" fetchPriority="high" />
    </div>
    <div className="shop-wrap cover-content">
      <div aria-live="polite" aria-atomic="true" className="cover-copy">
        <h1>{slide.title}<br /><span>{slide.accent}</span></h1>
        <p>{slide.text}</p>
        <div className="actions">
          <Link href={slide.href} className="action">{slide.action}<ArrowRight size={19} /></Link>
          <Link href="/servis#talep" className="action outline"><Headset size={19} /> Servis Talebi</Link>
        </div>
      </div>
      <div className="carousel">
        <button aria-label="Önceki slayt" onClick={() => move(-1)}><ChevronLeft size={19} /></button>
        <div className="markers">
          {slides.map((item, i) => <button key={item.path} aria-label={item.title + ' ' + item.accent}
            aria-pressed={i === index} onClick={() => setIndex(i)} />)}
        </div>
        <button aria-label="Sonraki slayt" onClick={() => move(1)}><ChevronRight size={19} /></button>
      </div>
    </div>
  </section>;
}
