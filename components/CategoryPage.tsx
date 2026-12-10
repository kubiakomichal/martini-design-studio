import Link from 'next/link';
import { SiteHeader } from './SiteHeader';
import { Footer } from './Footer';
import { PortfolioFilters } from './PortfolioFilters';
import { Pic } from './Pic';
import { getCategories, getCategory, type CategoryId } from '@/lib/categories';
import { projectsIn, projectHref, pad } from '@/lib/projects';
import { getDict } from '@/lib/dict';
import { alternates, href, ogLocale, type Locale } from '@/lib/i18n';

export function CategoryPage({ locale, id }: { locale: Locale; id: CategoryId }) {
  const t = getDict(locale);
  const tp = t.portfolio;
  const cat = getCategory(id, locale);
  const items = projectsIn(id, locale);
  const others = getCategories(locale).filter((c) => c.id !== id);
  const pf = href(locale, 'portfolio');
  return (
    <>
      <SiteHeader locale={locale} note={t.notes.portfolio} />
      <main id="main">
        <section className="wrap">
          <p className="crumbs">
            <Link href={pf}>{t.nav.portfolio}</Link> / {cat.name}
          </p>
          <div className="g12 page-head">
            <h1 className="display" style={{ gridColumn: '1 / 10', fontSize: 'clamp(56px, 10.4vw, 150px)', lineHeight: 0.84 }}>
              {cat.name}
            </h1>
            <p className="intro" style={{ gridColumn: '10 / 13', fontSize: 16, marginBottom: 10 }}>
              {cat.intro}
            </p>
          </div>
          <PortfolioFilters locale={locale} active={id} />
        </section>

        <section className="wrap" style={{ marginTop: 'clamp(48px, 6vw, 88px)' }} aria-label={cat.name}>
          {items.length === 0 ? (
            <div className="empty-state">
              <p className="lead">{tp.comingSoon}</p>
              <Link href={pf} className="ln">
                {tp.seeAll}
              </Link>
            </div>
          ) : (
            <div className="cat-list">
              {items.map((p, i) => {
                const flip = i % 2 === 1;
                return (
                  <article className="g12 cat-item" key={p.slug}>
                    <Link
                      href={projectHref(p, locale)}
                      className="proj"
                      aria-label={p.title}
                      style={{ gridColumn: flip ? '5 / 13' : '1 / 9', gridRow: 1 }}
                    >
                      <Pic image={p.cover} ratio="3 / 2" sizes="(max-width: 820px) 100vw, 64vw" priority={i === 0} />
                    </Link>
                    <div
                      className="info"
                      style={{ gridColumn: flip ? '1 / 5' : '9 / 13', gridRow: 1, [flip ? 'paddingRight' : 'paddingLeft']: 16 }}
                    >
                      <p className="num" style={{ fontSize: 18, letterSpacing: '0.12em' }}>
                        {pad(i + 1)} / {pad(items.length)}
                      </p>
                      <h2 className="display">{p.title}</h2>
                      <dl className="meta">
                        <dt>{tp.location}</dt>
                        <dd>{p.location}</dd>
                        {p.area && (
                          <>
                            <dt>{tp.area}</dt>
                            <dd>{p.area}</dd>
                          </>
                        )}
                        {p.scope && (
                          <>
                            <dt>{tp.scope}</dt>
                            <dd>{p.scope}</dd>
                          </>
                        )}
                        {p.rooms && (
                          <>
                            <dt>{tp.rooms}</dt>
                            <dd>{p.rooms}</dd>
                          </>
                        )}
                      </dl>
                      <Link href={projectHref(p, locale)} className="ln" style={{ alignSelf: 'flex-start' }}>
                        {tp.view}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section className="wrap" style={{ marginTop: 'clamp(96px, 11vw, 160px)' }} aria-labelledby="other-cats">
          <p id="other-cats" className="lab eyebrow" style={{ marginBottom: 28 }}>
            {tp.others}
          </p>
          <div className="cat-others">
            {others.map((c) => {
              const list = projectsIn(c.id, locale);
              const cover = list.find((p) => !p.placeholder)?.cover ?? list[0]?.cover ?? { placeholder: `${c.label} — ${tp.photo}` };
              return (
                <Link key={c.id} href={c.href} className="proj cat-other">
                  <Pic image={cover} className="thumb" decorative sizes="180px" />
                  <div>
                    <p className="display">{c.name}</p>
                    <p style={{ marginTop: 10, fontSize: 14, color: 'var(--ink-muted)' }}>
                      {pad(list.length)} {projectsWord(list.length, locale)}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
      <div style={{ marginTop: 'clamp(96px, 12.5vw, 180px)' }}>
        <Footer locale={locale} />
      </div>
    </>
  );
}

/** "1 projekt / 2 projekty / 5 projektów" */
function projectsWord(n: number, locale: Locale) {
  if (locale === 'en') return n === 1 ? 'project' : 'projects';
  if (n === 1) return 'projekt';
  const d = n % 10, h = n % 100;
  return d >= 2 && d <= 4 && (h < 12 || h > 14) ? 'projekty' : 'projektów';
}

export function categoryMetadata(id: CategoryId, locale: Locale) {
  const c = getCategory(id, locale);
  return {
    title: c.name,
    description: `${c.intro} ${getDict(locale).meta.categorySuffix}`,
    alternates: alternates(locale, id),
    openGraph: { title: `${c.name} — Martini Design Studio`, url: c.href, locale: ogLocale[locale] },
  };
}
