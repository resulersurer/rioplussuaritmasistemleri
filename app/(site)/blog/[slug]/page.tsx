import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { articles } from '../../articles';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

async function getArticle(params: Props['params']) {
  const { slug } = await params;
  return articles.find(article => article.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const article = await getArticle(params);
  return { title: article.title + ' | Rio Plus Blog', description: article.intro };
}

export default async function Article({ params }: Props) {
  const article = await getArticle(params);
  return <article className="shop-wrap inner-page reading">
    <Link href="/blog" className="text-link"><ArrowLeft size={18} /> Blog</Link>
    <h1>{article.title}</h1>
    <p className="intro">{article.intro}</p>
    <Image className="photo" src={article.image} alt={article.alt} width={619} height={619} preload />
    {article.sections.map(([heading, text]) =>
      <section key={heading}><h2>{heading}</h2><p>{text}</p></section>
    )}
    <footer>
      <h2>Kaynaklar</h2>
      {article.sources.map(source => <a key={source.url} className="text-link" href={source.url}
        rel="noopener noreferrer" target="_blank">{source.name} <ArrowUpRight size={17} /></a>)}
    </footer>
  </article>;
}
