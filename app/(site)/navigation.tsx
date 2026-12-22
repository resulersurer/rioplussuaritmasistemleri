'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { Brand } from '../brand';
import { categories } from './categories';

const links = [
  ['/servis', 'Servis ve Bakım'],
  ['/hakkimizda', 'Hakkımızda'],
  ['/blog', 'Blog'],
  ['/#iletisim', 'İletişim'],
];

export function Navigation({ phoneLabel, callLink }: { phoneLabel: string; callLink: string }) {
  const pathname = usePathname();
  const [mobile, setMobile] = useState(false);
  const [products, setProducts] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const productsButton = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setMobile(false);
    setProducts(false);
  }

  useEffect(() => {
    if (!mobile && !products) return;
    function outside(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) closeMenu();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      if (products) {
        setProducts(false);
        productsButton.current?.focus();
      } else {
        closeMenu();
        menuButton.current?.focus();
      }
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [mobile, products]);

  return <header ref={header} className="shop-header" onClick={event => {
    if (event.target instanceof Element && event.target.closest('a')) closeMenu();
  }}>
    <div className="shop-wrap shop-bar">
      <Brand />
      <nav id="shop-nav" className={mobile ? 'open' : ''} aria-label="Ana menü">
        <Link href="/" aria-current={pathname === '/' ? 'page' : undefined}>Ana Sayfa</Link>
        <div className="product-nav" onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) setProducts(false);
        }}>
          <button ref={productsButton} type="button" aria-expanded={products} aria-controls="category-menu"
            className={pathname.startsWith('/urunler') ? 'current' : ''}
            onClick={() => setProducts(!products)}>
            Ürünler <ChevronDown size={15} />
          </button>
          <div id="category-menu" hidden={!products}>
            <Link href="/urunler">Tüm ürünler</Link>
            {categories.map(category =>
              <Link key={category.id} href={category.href}>{category.label}</Link>
            )}
          </div>
        </div>
        {links.map(([href, title]) => <Link key={href} href={href}
          aria-current={pathname.startsWith(href) ? 'page' : undefined}>{title}</Link>)}
      </nav>
      <a className="action header-phone" href={callLink}>
        <Phone size={18} aria-hidden="true" />{phoneLabel}
      </a>
      <button type="button" className="burger" ref={menuButton} aria-expanded={mobile} aria-controls="shop-nav"
        aria-label={mobile ? 'Menüyü kapat' : 'Menüyü aç'} onClick={() => mobile ? closeMenu() : setMobile(true)}>
        {mobile ? <X /> : <Menu />}
      </button>
    </div>
  </header>;
}
