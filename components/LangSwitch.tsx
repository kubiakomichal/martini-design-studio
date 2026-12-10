'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, switchPath, type Locale } from '@/lib/i18n';
import { getDict } from '@/lib/dict';

/** PL / EN switch — links to the same page in the other language. */
export function LangSwitch({ locale, className = '' }: { locale: Locale; className?: string }) {
  const pathname = usePathname() || '/';
  const t = getDict(locale).lang;
  const name = (l: Locale) => (l === 'pl' ? t.names.polski : t.names.english);
  return (
    <nav className={`lang ${className}`} aria-label={t.label}>
      {locales.map((l, i) => (
        <span key={l}>
          {i > 0 && <span className="sep" aria-hidden="true">/</span>}
          {l === locale ? (
            <span className="on" aria-current="true" lang={l} title={name(l)}>
              {l.toUpperCase()}
            </span>
          ) : (
            <Link href={switchPath(pathname, l)} hrefLang={l} lang={l} title={name(l)} aria-label={name(l)}>
              {l.toUpperCase()}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
