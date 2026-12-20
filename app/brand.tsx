import { Droplet } from 'lucide-react';
import Link from 'next/link';

export function Brand() {
  return <Link href="/" className="brand" aria-label="Rio Plus ana sayfa">
    <span className="brand-icon"><Droplet size={19} strokeWidth={2.4} /></span>
    <span>rio<span className="brand-plus">plus</span><sup>+</sup></span>
  </Link>;
}
