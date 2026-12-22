import Link from 'next/link';
import { ProductGrid, products } from '../products';
import { categories } from '../categories';

export const metadata = {
  title: 'Ürünler | Rio Plus',
  description: 'Rio Plus su arıtma cihazlarını, bakım filtrelerini, filtre gövdelerini ve arıtma bataryalarını karşılaştırın.',
};

export default async function Catalog({ searchParams }: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  const { kategori } = await searchParams;
  const selected = categories.find(category => category.id === kategori);
  const items = selected ? products.filter(product => product.category === selected.id) : products;
  return <div className="shop-wrap inner-page">
    <h1>Ürün vitrini</h1>
    <nav aria-label="Ürün kategorileri" className="category-tabs">
      <Link href="/urunler" aria-current={selected ? undefined : 'page'}>Tüm ürünler</Link>
      {categories.map(category =>
        <Link href={category.href} key={category.id} aria-current={selected === category ? 'page' : undefined}>
          {category.label}
        </Link>
      )}
    </nav>
    <ProductGrid items={items} />
  </div>;
}
