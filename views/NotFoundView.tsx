import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { getDict } from '@/lib/dict';
import { href, type Locale } from '@/lib/i18n';

export function NotFoundView({ locale }: { locale: Locale }) {
  const t = getDict(locale).notFound;
  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main" className="wrap nf">
        <p className="lab">{t.error}</p>
        <h1 className="display">{t.title}</h1>
        <p className="lead" style={{ maxWidth: 560 }}>
          {t.text}
        </p>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
          <Link href={href(locale, 'home')} className="ln">{t.home}</Link>
          <Link href={href(locale, 'portfolio')} className="ln">{t.portfolio}</Link>
        </div>
      </main>
      <Footer locale={locale} variant="compact" />
    </>
  );
}
