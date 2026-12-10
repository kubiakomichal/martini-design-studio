import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { PortfolioFilters } from '@/components/PortfolioFilters';
import { PortfolioGrid } from '@/components/PortfolioGrid';
import { getProjects } from '@/lib/projects';
import { getDict } from '@/lib/dict';
import { alternates, href, ogLocale, type Locale } from '@/lib/i18n';

export function portfolioMetadata(locale: Locale): Metadata {
  return {
    title: 'Portfolio',
    description: getDict(locale).portfolio.intro,
    alternates: alternates(locale, 'portfolio'),
    openGraph: { title: 'Portfolio — Martini Design Studio', url: href(locale, 'portfolio'), locale: ogLocale[locale] },
  };
}

export function PortfolioView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <>
      <SiteHeader locale={locale} note={t.notes.portfolio} />
      <main id="main">
        <section className="wrap">
          <div className="g12 page-head">
            <h1 className="display" style={{ gridColumn: '1 / 9' }}>
              Portfolio
            </h1>
            <p className="intro" style={{ gridColumn: '9 / 13' }}>
              {t.portfolio.intro}
            </p>
          </div>
          <PortfolioFilters locale={locale} active="all" />
        </section>
        <section className="wrap" style={{ marginTop: 'clamp(48px, 5.6vw, 80px)' }} aria-label={t.portfolio.all}>
          <PortfolioGrid locale={locale} items={getProjects(locale)} />
        </section>
      </main>
      <div style={{ marginTop: 'clamp(96px, 12.5vw, 180px)' }}>
        <Footer locale={locale} />
      </div>
    </>
  );
}
