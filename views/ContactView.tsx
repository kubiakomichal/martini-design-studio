import { Suspense } from 'react';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { ContactForm } from '@/components/ContactForm';
import { ContactValue } from '@/components/ContactItems';
import { getSite } from '@/lib/site';
import { getDict } from '@/lib/dict';
import { alternates, href, ogLocale, type L, type Locale } from '@/lib/i18n';

const description: L = {
  pl: 'Opowiedz mi o swoim projekcie — dołącz rzut albo prosty szkic. Zwykle odpowiadam w ciągu 24 godzin. Martini Design Studio, Zduńska Wola, projekty w całej Polsce i za granicą.',
  en: 'Tell me about your project — attach a floor plan or a simple sketch. I usually respond within 24 hours. Martini Design Studio, Zduńska Wola, working across Poland and abroad.',
};

export function contactMetadata(locale: Locale): Metadata {
  const title = getDict(locale).contact.label;
  return {
    title,
    description: description[locale],
    alternates: alternates(locale, 'contact'),
    openGraph: { title: `${title} — Martini Design Studio`, url: href(locale, 'contact'), locale: ogLocale[locale] },
  };
}

export function ContactView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const t = d.contact;
  const site = getSite(locale);
  return (
    <>
      <SiteHeader locale={locale} note={d.notes.servicesContact} />
      <main id="main">
        <section className="wrap g12 contact-grid">
          <div className="contact-aside">
            <p className="lab">{t.label}</p>
            <h1 className="display">{t.title}</h1>
            <p style={{ fontSize: 17, lineHeight: 1.7, fontWeight: 500 }}>
              {t.responds} {site.responseTime}. {t.respondsRest}
            </p>
            <dl className="contact-dl">
              <dt>{t.phone}</dt>
              <dd><ContactValue item={site.phone} /></dd>
              <dt>{t.email}</dt>
              <dd><ContactValue item={site.email} /></dd>
              <dt>Instagram</dt>
              <dd><ContactValue item={site.instagram} /></dd>
              <dt>{t.studio}</dt>
              <dd>{site.location.town} — {t.working}</dd>
            </dl>
            <div className="plan-note">
              <svg viewBox="0 0 80 80" width="72" height="72" aria-hidden="true" style={{ flexShrink: 0 }}>
                <g fill="none" stroke="#F1EAE2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 10 L71 8 L72 70 L9 72 Z" />
                  <path d="M40 9 L39 38 M39 50 L40 71 M9 42 L28 41" />
                  <path d="M52 71 L52 58 A13 13 0 0 1 65 71" />
                </g>
              </svg>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <p style={{ fontSize: 16, fontWeight: 600 }}>{t.planTitle}</p>
                <p style={{ fontSize: 14, lineHeight: 1.7 }}>{t.planText}</p>
              </div>
            </div>
          </div>
          <div className="contact-form-col" id="enquiry" style={{ scrollMarginTop: 24 }}>
            <Suspense fallback={<div className="ok" aria-busy="true" style={{ minHeight: 600 }} />}>
              <ContactForm locale={locale} />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer locale={locale} variant="compact" />
    </>
  );
}
