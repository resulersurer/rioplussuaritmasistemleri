import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Rio Plus | Su Arıtma Sistemleri',
  description: 'Rio Plus ev tipi su arıtma sistemleri, kurulum ve düzenli filtre bakım hizmetleri.',
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="tr"><body>{children}</body></html>;
}
