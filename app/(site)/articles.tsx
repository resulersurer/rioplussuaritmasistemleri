import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const waterSafety = {
  name: 'Dünya Sağlık Örgütü · İçme suyu ve sağlık',
  url: 'https://www.who.int/news-room/fact-sheets/detail/drinking-water',
};
const choosingFilters = {
  name: 'CDC · Ev tipi su filtresi seçimi ve bakımı',
  url: 'https://www.cdc.gov/drinking-water/prevention/about-choosing-home-water-filters.html',
};
const treatment = {
  name: 'CDC · Ev tipi su arıtma yöntemleri',
  url: 'https://www.cdc.gov/drinking-water/about/about-home-water-treatment-systems.html',
};

export const articles = [
  {
    slug: 'icme-suyu-ve-saglik',
    category: 'Su ve sağlık',
    title: 'Berrak su her zaman güvenli mi?',
    image: '/gorseller/su.webp',
    alt: 'Bir su bardağına dolan suyun yakından görünümü',
    intro: 'Bir bardak suyun görünüşü ve tadı, içeriği hakkında sınırlı bilgi verir. Sağlık açısından önemli bazı mikroorganizmalar ve kimyasal maddeler suyun rengini, kokusunu veya tadını değiştirmeyebilir.',
    sections: [
      ['Suyun kaynağını öğrenin', 'Mikroorganizmalarla kirlenmiş içme suyu, ishalle seyreden enfeksiyonlara yol açabilir. Şebeke suyu kullanıyorsanız bölgenizin su idaresinin yayımladığı analiz sonuçlarına ve güncel duyurularına bakın. Kuyu suyu için hangi testlerin gerektiğini yerel sağlık birimine danışın.'],
      ['Tat ile güvenliği ayrı değerlendirin', 'Örneğin aktif karbon, klor tadını ve kokusunu azaltabilir. Tadın değişmesi, sudaki mikropların da giderildiğini göstermez. Belirli bir madde için endişeniz varsa analiz sonucu ile o maddeye yönelik ürün performansını birlikte inceleyin.'],
      ['Bir değişiklik fark ettiğinizde', 'Suyun rengi, kokusu veya tadı aniden değişirse su idaresine başvurun ve gerekirse yetkili bir laboratuvardan analiz isteyin. Bir içme suyu uyarısı varsa evde filtre kullanıyor olsanız bile yetkililerin o uyarı için verdiği talimatları izleyin.'],
    ],
    sources: [waterSafety, choosingFilters],
  },
  {
    slug: 'filtre-degisim-zamani',
    category: 'Bakım rehberi',
    title: 'Su arıtma filtresi ne zaman değişir?',
    image: '/gorseller/filtreler.webp',
    alt: 'Farklı yapıdaki yedek filtre kartuşları',
    intro: 'Aynı cihazdaki iki filtrenin değişim zamanı farklı olabilir. Bakım planını hazırlarken her filtrenin üzerindeki model koduna ve üreticinin kullanım kılavuzuna bakın.',
    sections: [
      ['İlk kaydı kurulumda açın', 'Cihazın modelini, takılan filtrelerin kodlarını ve kurulum tarihini kaydedin. Kılavuzda bir süre veya su miktarı belirtilmişse bu değerleri de not edin. Düzenli bakım filtrenin işlevini sürdürmesine yardımcı olur ve içinde mikroorganizma üremesi riskini azaltır.'],
      ['Altı aylık hatırlatma nasıl çalışır?', 'Rio Plus servis ekibi, kaydedilen kurulum veya son filtre değişiminden altı ay sonra panelinde bir bakım hatırlatması görür. Bu tarih bir kontrol noktasıdır. Her parçanın değişim zamanını belirlerken üreticinin talimatları ve kullanım miktarı esas alınır.'],
      ['Servis öncesi ne hazırlamalısınız?', 'Cihaz etiketinin ve filtrelerin fotoğrafını çekin. Son değişim tarihini ve varsa su akışında fark ettiğiniz değişikliği paylaşın. Bakım sonrasında hangi parçaların değiştiğini ve bir sonraki kontrol tarihini kaydedin.'],
    ],
    sources: [choosingFilters],
  },
  {
    slug: 'ev-tipi-aritma-secimi',
    category: 'Ürün rehberi',
    title: 'Eviniz için arıtma cihazı nasıl seçilir?',
    image: '/gorseller/kurulum.webp',
    alt: 'Lavabonun altındaki dolaba yerleştirilmiş su arıtma cihazı',
    intro: 'Cihaz seçimine iki soruyla başlayın. Hangi musluklardan arıtılmış su almak istiyorsunuz? Suda hangi özellikleri değiştirmeyi amaçlıyorsunuz?',
    sections: [
      ['Kullanım noktasını seçin', 'Sadece içmek ve yemek hazırlamak için su arıtmak istiyorsanız mutfakta tek bir musluğa bağlanan cihazları değerlendirebilirsiniz. Evin tamamında suyu filtrelemek için tesisat girişine uygun ayrı bir çözüm gerekir.'],
      ['Ürünün belgelerini karşılaştırın', 'Ters ozmoz, suyu basınçla bir membrandan geçirir ve bazı çözünmüş maddeleri azaltabilir. Hangi maddelerin ne ölçüde azaldığını modelin performans belgesinde arayın. Örneğin tat ve kokuya yönelik bir test, kurşun azaltma performansı hakkında bilgi vermez.'],
      ['Dolabın içini ölçün', 'Dolabın dış ölçüleri yerine sifon, vana ve raflardan sonra kalan alanı ölçün. Kapağın açılmasına ve kartuşların sökülebilmesine yetecek boşluğu da hesaba katın. Satın almadan önce yedek filtrelerin kodlarını ve değişim maliyetini sorun.'],
    ],
    sources: [treatment, choosingFilters],
  },
];

export function ArticleGrid() {
  return <div className="article-grid">
    {articles.map(article => <Link key={article.slug} href={'/blog/' + article.slug}>
      <Image src={article.image} alt={article.alt} width={619} height={619} sizes="(max-width: 740px) 94vw, 410px" />
      <span>{article.category}</span>
      <h3>{article.title} <ArrowUpRight size={20} aria-hidden="true" /></h3>
    </Link>)}
  </div>;
}
