import Link from 'next/link';
import { SiteHeader } from './SiteHeader';
import { Footer } from './Footer';
import { PortfolioFilters } from './PortfolioFilters';
import { Pic } from './Pic';
import { categories, getCategory, type CategoryId } from '@/lib/categories';
import { projectsIn, projectHref, pad } from '@/lib/projects';

export function CategoryPage({ id }: { id: CategoryId }) {
  const cat = getCategory(id);
  const items = projectsIn(id);
  const others = categories.filter((c) => c.id !== id);
  return (
    <>
      <SiteHeader note="Portfolio" />
      <main id="main">
        <section className="wrap">
          <p className="crumbs">
            <Link href="/portfolio/">Portfolio</Link> / {cat.name}
          </p>
          <div className="g12 page-head">
            <h1 className="display" style={{ gridColumn: '1 / 10', fontSize: 'clamp(56px, 10.4vw, 150px)', lineHeight: 0.84 }}>
              {cat.name}
            </h1>
            <p className="intro" style={{ gridColumn: '10 / 13', fontSize: 16, marginBottom: 10 }}>
              {cat.intro}
            </p>
          </div>
          <PortfolioFilters active={id} />
        </section>

        <section className="wrap" style={{ marginTop: 'clamp(48px, 6vw, 88px)' }} aria-label={`${cat.name} projects`}>
          {items.length === 0 ? (
            <div className="empty-state">
              <p className="lead">New {cat.name.toLowerCase()} projects are on their way.</p>
              <Link href="/portfolio/" className="ln">
                See all projects
              </Link>
            </div>
          ) : (
            <div className="cat-list">
              {items.map((p, i) => {
                const flip = i % 2 === 1;
                return (
                  <article className="g12 cat-item" key={p.slug}>
                    <Link
                      href={projectHref(p)}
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
                        <dt>Location</dt>
                        <dd>{p.location}</dd>
                        {p.area && (
                          <>
                            <dt>Area</dt>
                            <dd>{p.area}</dd>
                          </>
                        )}
                        {p.scope && (
                          <>
                            <dt>Scope</dt>
                            <dd>{p.scope}</dd>
                          </>
                        )}
                        {p.rooms && (
                          <>
                            <dt>Rooms</dt>
                            <dd>{p.rooms}</dd>
                          </>
                        )}
                      </dl>
                      <Link href={projectHref(p)} className="ln" style={{ alignSelf: 'flex-start' }}>
                        View project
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
            Other categories
          </p>
          <div className="cat-others">
            {others.map((c) => {
              const list = projectsIn(c.id);
              const cover = list.find((p) => !p.placeholder)?.cover ?? list[0]?.cover ?? { placeholder: `${c.label} photo` };
              return (
                <Link key={c.id} href={c.href} className="proj cat-other">
                  <Pic image={cover} className="thumb" decorative sizes="180px" />
                  <div>
                    <p className="display">{c.name}</p>
                    <p style={{ marginTop: 10, fontSize: 14, color: 'var(--ink-muted)' }}>
                      {pad(list.length)} {list.length === 1 ? 'project' : 'projects'}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
      <div style={{ marginTop: 'clamp(96px, 12.5vw, 180px)' }}>
        <Footer />
      </div>
    </>
  );
}

export function categoryMetadata(id: CategoryId) {
  const c = getCategory(id);
  return {
    title: c.name,
    description: `${c.intro} Interior design projects by Martini Design Studio.`,
    alternates: { canonical: c.href },
    openGraph: { title: `${c.name} — Martini Design Studio`, url: c.href },
  };
}
