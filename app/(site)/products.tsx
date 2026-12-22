import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { categories } from './categories';

type Product = {
  slug: string;
  category: typeof categories[number]['id'];
  name: string;
  image: string;
  alt: string;
  highlights: string[];
  description: string;
  fit: string;
};

export const products: Product[] = [
  {
    slug: 'mavi-su-aritma-cihazi', category: 'cihazlar', name: 'Rio Plus Mavi',
    image: 'mavi', alt: 'Beyaz şeritli mavi Rio Plus su arıtma cihazı',
    highlights: ['Mavi gövde', 'Kapalı kasa', 'Beyaz şerit'],
    description: 'Beyaz şeritli mavi modelde tank ve filtreler tek kasada toplanır. Yuvarlatılmış gövde, mutfak dolabında ayrı bir tank alanı ayırmadan yerleşim planlamanıza yardımcı olur.',
    fit: 'Dolabın iç yüksekliğini ve sifonla dolap kapağı arasındaki mesafeyi ölçün. Filtre değişimi sırasında üst kapağı açmak için gerekecek boşluğu da birlikte kontrol edelim.',
  },
  {
    slug: 'kirmizi-su-aritma-cihazi', category: 'cihazlar', name: 'Rio Plus Kırmızı',
    image: 'kirmizi', alt: 'Yarı saydam kırmızı üst kapaklı beyaz Rio Plus cihazı',
    highlights: ['Yarı saydam kapak', 'Beyaz alt gövde', 'Kapalı kasa'],
    description: 'Kırmızı kapağın ardından üst bölümdeki filtrelerin yerleşimini görebilirsiniz. Alt bölüm beyaz, kasa köşeleri yuvarlatılmıştır.',
    fit: 'Tezgâh altının fotoğrafını ve yaklaşık ölçülerini paylaşın. Kapağın açılma payını ve su bağlantısına erişimi değerlendirelim.',
  },
  {
    slug: 'uclu-kartus-filtre-seti', category: 'filtreler', name: 'Üçlü kartuş filtre seti',
    image: 'kartus', alt: 'Yan yana PP, UDF ve CTO filtre kartuşları',
    highlights: ['PP sediment', 'UDF granül karbon', 'CTO blok karbon'],
    description: 'Ayrı haznelere takılan üç farklı kartuş bir arada. PP kartuş, sudaki parçacıkları tutmak için kullanılır. Karbon kartuşlar suyun tat ve kokusunu iyileştirmeye yardımcı olabilir.',
    fit: 'Eski kartuşun boyunu, çapını ve etiketini kontrol edin. Hazne ölçüsü ve kartuş dizilimi cihaz modeline göre değişebilir.',
  },
  {
    slug: 'aritma-bataryalari', category: 'musluklar', name: 'Arıtma bataryaları',
    image: 'batarya', alt: 'Mat siyah, bakır tonlu ve krom görünümlü arıtma bataryaları',
    highlights: ['Mat siyah', 'Bakır tonu', 'Krom görünüm'],
    description: 'Çift kumandalı, yüksek çıkışlı mutfak bataryaları. Lavabo ve dolap kulplarına göre siyah, bakır tonlu veya krom görünümlü seçenekleri karşılaştırabilirsiniz.',
    fit: 'Mevcut bataryanın bağlantılarını, montaj deliğini ve pencere açıklığını kontrol edin. Arıtma hattı bağlantısının uygunluğunu kurulumdan önce teyit edelim.',
  },
  {
    slug: 'beyaz-su-aritma-cihazi', category: 'cihazlar', name: 'Rio Plus Beyaz',
    image: 'beyaz', alt: 'Parlak beyaz kapalı kasalı Rio Plus cihazı',
    highlights: ['Beyaz üst kapak', 'Kapalı kasa', 'Yuvarlatılmış köşeler'],
    description: 'Üst kapağı ve alt gövdesi aynı beyaz tonda olan bu ev tipi cihaz, mutfakta sade bir görünüm isteyenler için bir seçenek. Bağlantılar için kasanın arkasında boşluk bırakılır.',
    fit: 'Kullanacağınız alanın ölçülerini ve günlük su tüketiminizi paylaşın. Yerleşim ve filtre seçeneklerini bu bilgilere göre netleştirelim.',
  },
  {
    slug: 'mavi-seritli-su-aritma-cihazi', category: 'cihazlar', name: 'Rio Plus Mavi Şerit',
    image: 'beyaz-mavi', alt: 'Mavi şeritli yuvarlak beyaz Rio Plus cihazı',
    highlights: ['Beyaz gövde', 'Mavi şerit', 'Yuvarlak ön yüz'],
    description: 'Mavi şeritli modelde ön yüz yuvarlak, arka bölüm kademelidir. Sistem parçaları beyaz gövde içinde yer alır. Kurulumda su girişi ve arıtma musluğu için bağlantı yolu belirlenir.',
    fit: 'Dolap içindeki boruları da hesaba katarak kullanılabilir alanı ölçün. Cihazın yerleşimini ve bakım için gereken alanı birlikte değerlendirelim.',
  },
  {
    slug: 'hat-tipi-filtre-seti', category: 'filtreler', name: 'Hat tipi filtre seti',
    image: 'inline', alt: 'Renkli etiketlere sahip üç hat tipi filtre',
    highlights: ['Inline gövde', 'Uçtan bağlantı', 'Üçlü set'],
    description: 'Hat tipi filtreler kendi gövdeleriyle birlikte değiştirilir. Bağlantı uçları doğrudan cihazın su hattına takılır. Farklı kademeler için kullanılan parçalar birbirinden farklı olabilir.',
    fit: 'Mevcut filtrenin etiketindeki kodu, akış yönünü ve bağlantı uçlarını gösteren bir fotoğraf paylaşın. Doğru seti seçmek için bu bilgileri karşılaştıralım.',
  },
  {
    slug: 'uclu-filtre-govdesi', category: 'filtreler', name: 'Üçlü filtre gövdesi',
    image: 'filtre-govdesi', alt: 'Mavi başlıklı, üç şeffaf hazneli filtre gövdesi',
    highlights: ['Üç hazne', 'Şeffaf gövde', 'Duvar bağlantısı'],
    description: 'Üç ayrı filtre kartuşunun yan yana takılabildiği gövde. Şeffaf hazneler kartuşları dışarıdan görmeyi sağlar. Filtrasyon özelliklerini haznelerin içine takılacak kartuşlar belirler.',
    fit: 'Su hattı bağlantı çapını ve montaj alanının genişliğini kontrol edin. Hazneleri sökebilmek için alt tarafta yeterli mesafe bırakın.',
  },
];

export function ProductGrid({ items }: { items: Product[] }) {
  return <div className="product-grid">
    {items.map(product => (
      <Link className="product" href={'/urunler/' + product.slug} key={product.slug}>
        <div className="product-image">
          <Image src={'/urunler/' + product.image + '.webp'} alt={product.alt} width={619} height={619}
            sizes="(max-width: 760px) 48vw, (max-width: 1020px) 33vw, 310px" />
        </div>
        <div className="product-caption">
          <div>
            <span>{categories.find(c => c.id === product.category)?.label}</span>
            <h3>{product.name}</h3>
          </div>
          <ArrowUpRight size={21} aria-hidden="true" />
        </div>
      </Link>
    ))}
  </div>;
}
