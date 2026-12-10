import Link from 'next/link';
import { href, type Locale } from '@/lib/i18n';
import { getDict } from '@/lib/dict';

export function Logo({ locale, asLink = true, className = '' }: { locale: Locale; asLink?: boolean; className?: string }) {
  const inner = (
    <>
      <span>MARTINI</span>{' '}
      <span>DESIGN</span>{' '}
      <span className="light">STUDIO</span>
    </>
  );
  if (!asLink)
    return (
      <span className={`logo ${className}`} aria-label="Martini Design Studio" role="img">
        {inner}
      </span>
    );
  return (
    <Link href={href(locale, 'home')} className={`logo ${className}`}>
      {inner}
      <span className="sr-only">{getDict(locale).homeSr}</span>
    </Link>
  );
}
