import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { ProcessStages } from '@/components/ProcessStages';
import { getDict } from '@/lib/dict';
import { alternates, href, ogLocale, type L, type Locale } from '@/lib/i18n';

const description: L = {
  pl: 'Pięć kroków od rzutu do domu gotowego do realizacji: konsultacja, układ funkcjonalny, modelowanie 3D, dobór materiałów, wizualizacje końcowe i dokumentacja techniczna.',
  en: 'Five steps from your floor plan to a home that is ready to build: consultation, functional layout, 3D modelling, material selection, final visualizations and technical documentation.',
};

export function processMetadata(locale: Locale): Metadata {
  const title = getDict(locale).process.title;
  return {
    title,
    description: description[locale],
    alternates: alternates(locale, 'process'),
    openGraph: { title: `${title} — Martini Design Studio`, url: href(locale, 'process'), locale: ogLocale[locale] },
  };
}

export function ProcessView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const t = d.process;
  return (
    <>
      <SiteHeader locale={locale} note={d.notes.process} />
      <main id="main">
        <section className="wrap">
          <div className="g12 page-head">
            <h1 className="display" style={{ gridColumn: '1 / 9', fontSize: 'clamp(64px, 12.2vw, 176px)', lineHeight: 0.84 }}>
              {t.title}
            </h1>
            <p className="intro" style={{ gridColumn: '9 / 13' }}>
              {t.intro}
            </p>
          </div>
        </section>
        <section className="wrap" style={{ marginTop: 'clamp(48px, 6.7vw, 96px)' }} aria-label={t.stages}>
          <ProcessStages locale={locale} />
        </section>
        <section className="wrap" style={{ marginTop: 'clamp(72px, 9.7vw, 140px)' }}>
          <Link href={href(locale, 'services')} className="g12 big-link">
            <span className="lab" style={{ gridColumn: '1 / 4' }}>
              {t.next}
            </span>
            <span className="display" style={{ gridColumn: '4 / 13' }}>
              {t.nextLink}
            </span>
          </Link>
        </section>
      </main>
      <div style={{ marginTop: 'clamp(96px, 11vw, 160px)' }}>
        <Footer locale={locale} />
      </div>
    </>
  );
}
