import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { getPackages, getComparison } from '@/lib/services';
import { getDict } from '@/lib/dict';
import { alternates, href, ogLocale, type L, type Locale } from '@/lib/i18n';

const description: L = {
  pl: 'Dwa sposoby współpracy: Pełny projekt wnętrza (wszystkie pięć etapów) lub Projekt podstawowy (konsultacja, układ funkcjonalny i podstawowa dokumentacja techniczna). Wycena indywidualna, na podstawie rzutu.',
  en: 'Two ways to work together: Full Interior Design (all five stages) or Essential Design (consultation, functional layout and basic technical documentation). Individually priced, based on your floor plan.',
};

export function servicesMetadata(locale: Locale): Metadata {
  const title = getDict(locale).services.title;
  return {
    title,
    description: description[locale],
    alternates: alternates(locale, 'services'),
    openGraph: { title: `${title} — Martini Design Studio`, url: href(locale, 'services'), locale: ogLocale[locale] },
  };
}

export function ServicesView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const t = d.services;
  const packages = getPackages(locale);
  const comparison = getComparison(locale);
  const contact = href(locale, 'contact');
  return (
    <>
      <SiteHeader locale={locale} note={d.notes.servicesContact} />
      <main id="main">
        <section className="wrap">
          <div className="g12 page-head">
            <h1 className="display" style={{ gridColumn: '1 / 8', fontSize: 'clamp(64px, 12.2vw, 176px)', lineHeight: 0.84 }}>
              {t.title}
            </h1>
            <p className="intro" style={{ gridColumn: '8 / 13' }}>
              {t.intro}
            </p>
          </div>
        </section>

        <section className="wrap" style={{ marginTop: 'clamp(48px, 6vw, 88px)' }} aria-label={t.packages}>
          <div className="pkgs">
            {packages.map((pk, i) => (
              <article key={pk.id} className="pk reveal" style={{ transitionDelay: `${i * 100}ms` }} aria-labelledby={`pk-${pk.id}`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <p className="lab">{t.package} {String(i + 1).padStart(2, '0')}</p>
                  <span className="badge" aria-hidden="true" style={{ background: pk.color }} />
                </div>
                <h2 id={`pk-${pk.id}`} className="display">
                  {pk.name}
                </h2>
                <p className="body-text" style={{ lineHeight: 1.7 }}>
                  {pk.description}
                </p>
                <div>
                  <h3 className="lab" style={{ marginBottom: 8 }}>
                    {t.includes}
                  </h3>
                  <ol className="steps">
                    {pk.includes.map((s, k) => (
                      <li key={s}>
                        <span>{String(k + 1).padStart(2, '0')}</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>
                {pk.focus && (
                  <div>
                    <h3 className="lab" style={{ marginBottom: 12 }}>
                      {t.focus}
                    </h3>
                    <div className="tags">
                      {pk.focus.map((f) => (
                        <span key={f}>{f}</span>
                      ))}
                    </div>
                  </div>
                )}
                <div>
                  <h3 className="lab" style={{ marginBottom: 12 }}>
                    {t.ideal}
                  </h3>
                  <p style={{ fontSize: 15, lineHeight: 1.7 }}>{pk.idealFor}</p>
                </div>
                <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <p style={{ fontSize: 14, color: 'var(--ink-muted)' }}>{t.priced}</p>
                  <Link href={`${contact}?package=${pk.id}#enquiry`} className="btn">
                    <span>{t.choose} {pk.name}</span>
                    <span className="arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap" style={{ marginTop: 'clamp(88px, 9.7vw, 140px)' }} aria-labelledby="compare">
          <div className="g12" style={{ alignItems: 'end', marginBottom: 40 }}>
            <p className="lab" style={{ gridColumn: '1 / 4' }}>
              {t.side}
            </p>
            <h2 id="compare" className="display" style={{ gridColumn: '4 / 13', fontSize: 'clamp(36px, 3.9vw, 56px)', lineHeight: 0.95 }}>
              {t.covers}
            </h2>
          </div>
          <div className="cmp-wrap">
            <table className="cmp">
              <thead>
                <tr>
                  <th scope="col">{t.stage}</th>
                  {packages.map((pk, i) => (
                    <th scope="col" key={pk.id}>
                      {String(i + 1).padStart(2, '0')} {pk.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.stage}>
                    <th scope="row">{row.stage}</th>
                    {[row.full, row.essential].map((v, k) => (
                      <td key={k} className={v ? 'yes' : 'no'}>
                        {v || <span aria-label={t.notIncluded}>—</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="wrap" style={{ marginTop: 'clamp(72px, 8.3vw, 120px)' }}>
          <Link href={`${contact}?package=unsure#enquiry`} className="g12 big-link">
            <span className="lab" style={{ gridColumn: '1 / 4' }}>
              {t.unsure}
            </span>
            <span className="display" style={{ gridColumn: '4 / 13', fontSize: 'clamp(40px, 5vw, 72px)' }}>
              {t.unsureLink}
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
