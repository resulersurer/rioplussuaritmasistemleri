import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Rio Plus | Su Arıtma Sistemleri',
  description: 'Rio Plus’ın ev tipi su arıtma cihazlarını, yedek filtrelerini ve arıtma musluklarını inceleyin. Güngören’deki mağazamızdan kurulum ve servis desteği alın.',
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="tr"><body>{children}</body></html>;
}
