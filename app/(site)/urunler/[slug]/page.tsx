import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, MessageCircle, Phone } from 'lucide-react';
import { products } from '../../products';
import { categories } from '../../categories';
import { callLink, messageLink, phoneLabel } from '../../contact';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

async function getProduct(params: Props['params']) {
  const { slug } = await params;
  return products.find(product => product.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const product = await getProduct(params);
  return { title: product.name + ' | Rio Plus Su Arıtma', description: product.description };
}

export default async function Detail({ params }: Props) {
  const product = await getProduct(params);
  const category = categories.find(category => category.id === product.category)!;
  const message = 'Merhaba, ' + product.name + ' için fiyat ve uygunluk bilgisi alabilir miyim?';
  return <div className="shop-wrap inner-page">
    <Link href={category.href} className="text-link"><ArrowLeft size={18} />{category.label}</Link>
    <article className="two-col detail">
      <Image className="photo" src={'/urunler/' + product.image + '.webp'} alt={product.alt} width={619} height={619} preload />
      <div>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <ul className="specs">{product.highlights.map(text => <li key={text}>{text}</li>)}</ul>
        <h2>Seçim yaparken</h2>
        <p>{product.fit}</p>
        <div className="actions">
          <a className="action" href={messageLink(message)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> WhatsApp’tan sor</a>
          <a className="action outline" href={callLink}><Phone size={17} /> {phoneLabel}</a>
        </div>
      </div>
    </article>
  </div>;
}
