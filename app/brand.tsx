import Image from 'next/image';
import Link from 'next/link';

export function Brand() {
  return <Link href="/" className="brand" aria-label="Rio Plus ana sayfa">
    <Image src="/rio-plus.webp" width={895} height={270} alt="Rio Plus Su Arıtma Sistemleri" unoptimized />
  </Link>;
}
