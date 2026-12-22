import { ArticleGrid } from '../articles';

export const metadata = {
  title: 'Blog | Rio Plus',
  description: 'İçme suyu, ev tipi arıtma sistemi seçimi ve filtre bakımı hakkında kaynaklı rehberler.',
};

export default function Blog() {
  return <div className="shop-wrap inner-page">
    <h1>Rio Plus Blog</h1>
    <ArticleGrid />
  </div>;
}
