import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { Pic } from '@/components/Pic';
import { drawings } from '@/components/illustrations/FloorPlan';
import { getCategory } from '@/lib/categories';
import { getProject, neighbours, projectHref, projects, type GalleryImage } from '@/lib/projects';
import { isPhoto } from '@/lib/images';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const href = projectHref(p);
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: href },
    robots: p.placeholder ? { index: false } : undefined,
    openGraph: {
      title: `${p.title} — Martini Design Studio`,
      description: p.summary,
      url: href,
      type: 'article',
      ...(isPhoto(p.cover) ? { images: [{ url: `/img/${p.cover.src}-1280.webp`, alt: p.cover.alt }] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const cat = getCategory(p.category);
  const { prev, next } = neighbours(p.slug);

  const specs = [
    { k: 'Category', v: cat.singular },
    { k: 'Location', v: p.location },
    { k: 'Area', v: p.area },
    { k: 'Scope', v: p.scope },
    { k: 'Year', v: p.year },
  ].filter((s) => s.v);

  const framed = p.gallery.filter((g) => !g.wide);
  const wide = p.gallery.filter((g) => g.wide);
  const pairs: GalleryImage[][] = [];
  for (let i = 0; i < framed.length; i += 2) pairs.push(framed.slice(i, i + 2));
  const Drawing = p.plan ? drawings[p.plan.drawing] : null;

  return (
    <>
      <SiteHeader note="Portfolio" />
      <main id="main">
        <article>
          <section className="wrap">
            <p className="crumbs">
              <Link href="/portfolio/">Portfolio</Link> / <Link href={cat.href}>{cat.name}</Link>
            </p>
            <h1 className="display pj-title">{p.title}</h1>
            <dl className="pj-specs">
              {specs.map((s) => (
                <div key={s.k}>
                  <dt className="lab">{s.k}</dt>
                  <dd>{s.v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <Pic image={p.cover} className="hero-img" sizes="100vw" priority />

          <section className="wrap pj-section">
            <div className="g12">
              <p className="lab" style={{ gridColumn: '1 / 4' }}>
                The space
              </p>
              <div style={{ gridColumn: '5 / 12', display: 'flex', flexDirection: 'column', gap: 24 }}>
                <p className="lead">{p.lead}</p>
                {p.body.map((t, i) => (
                  <p key={i} className="body-text" style={{ maxWidth: 620 }}>
                    {t}
                  </p>
                ))}
              </div>
            </div>
          </section>

          {pairs.map((pair, r) => (
            <section className="wrap pj-section" key={r} aria-label="Project images">
              <div className="g12">
                {pair.map((g, k) => {
                  const first = k === 0;
                  const col = pair.length === 1 ? '3 / 11' : first ? '1 / 8' : '8 / 13';
                  return (
                    <figure
                      key={k}
                      style={{ gridColumn: col, gridRow: 1, marginTop: !first && pair.length > 1 ? 'clamp(64px, 8.3vw, 120px)' : 0 }}
                    >
                      <Pic image={g.image} ratio={pair.length === 1 ? '3 / 2' : first ? '4 / 3' : '3 / 4'} sizes="(max-width: 820px) 100vw, 56vw" />
                      {g.caption && <figcaption className="cap">{g.caption}</figcaption>}
                    </figure>
                  );
                })}
              </div>
            </section>
          ))}

          {(Drawing || p.materials) && (
            <section className="wrap pj-section">
              <div className="g12" style={{ alignItems: 'start' }}>
                {Drawing && p.plan && (
                  <figure className="plan reveal" style={{ gridColumn: '1 / 8' }}>
                    <Drawing />
                    <figcaption className="cap" style={{ marginTop: 20 }}>
                      {p.plan.caption}
                    </figcaption>
                  </figure>
                )}
                {p.materials && (
                  <div style={{ gridColumn: Drawing ? '9 / 13' : '5 / 12' }}>
                    <h2 className="lab" style={{ marginBottom: 20 }}>
                      Materials
                    </h2>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {p.materials.map((m) => (
                        <li className="sw" key={m.name}>
                          <i style={{ background: m.color }} aria-hidden="true" />
                          <div>
                            {m.name}
                            <small>{m.use}</small>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          {wide.map((g, i) => (
            <figure key={i}>
              <Pic image={g.image} className="hero-img secondary" sizes="100vw" />
              {g.caption && (
                <figcaption className="wrap cap">{g.caption}</figcaption>
              )}
            </figure>
          ))}
        </article>

        <nav className="wrap" style={{ marginTop: 'clamp(96px, 11vw, 160px)' }} aria-label="More projects">
          <div className="pj-nav-top">
            <div className="links">
              <Link href="/portfolio/" className="ln">
                ← All projects
              </Link>
              {prev.slug !== next.slug && prev.slug !== p.slug && (
                <Link href={projectHref(prev)} className="ln" rel="prev">
                  Previous: {prev.title}
                </Link>
              )}
            </div>
            <p className="lab">Next project</p>
          </div>
          <Link href={projectHref(next)} className="proj g12 pj-next" rel="next">
            <span className="display" style={{ gridColumn: '1 / 9' }}>
              {next.title}
            </span>
            <span style={{ gridColumn: '10 / 13', display: 'block' }}>
              <Pic image={next.cover} ratio="4 / 5" decorative sizes="(max-width: 820px) 60vw, 24vw" as="span" />
            </span>
          </Link>
        </nav>
      </main>
      <div style={{ marginTop: 'clamp(96px, 12.5vw, 180px)' }}>
        <Footer />
      </div>
    </>
  );
}
