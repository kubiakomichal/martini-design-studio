import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { ProjectCard } from '@/components/ProjectCard';
import { categories } from '@/lib/categories';
import { getProject } from '@/lib/projects';
import { stages } from '@/lib/process';
import { site } from '@/lib/site';
import { StructuredData } from '@/components/StructuredData';

export const metadata: Metadata = {
  title: { absolute: 'Martini Design Studio — Interior design, Zduńska Wola' },
  alternates: { canonical: '/' },
};

/** Homepage selection — edit to feature different projects or photos. */
const featured = {
  hero: { slug: 'house-by-the-field' },
  left: { slug: 'under-the-eaves', categoryLabel: 'Individual room' },
  right: {
    slug: 'house-by-the-field',
    title: 'House by the Field — Kitchen',
    image: { src: 'kitchen-wall', alt: 'Oak kitchen wall with built-in black oven and fridge' } as const,
  },
  quote: { slug: 'brick-and-oak-bathroom', categoryLabel: 'Individual room' },
};

function req(slug: string) {
  const p = getProject(slug);
  if (!p) throw new Error(`Featured project "${slug}" not found`);
  return p;
}

export default function Home() {
  const hero = req(featured.hero.slug);
  const left = req(featured.left.slug);
  const right = req(featured.right.slug);
  const quote = req(featured.quote.slug);

  return (
    <>
      <StructuredData />
      <SiteHeader note={site.tagline} upper={false} />
      <main id="main">
        <section className="wrap" aria-label="Selected work">
          <div className="g12 home-hero">
            <div className="intro">
              <p className="lab eyebrow">Selected work</p>
              <h1 className="statement">Real homes for real people — not stage sets that only look good in photographs.</h1>
              <Link href="/portfolio/" className="ln" style={{ alignSelf: 'flex-start' }}>
                Explore the portfolio
              </Link>
            </div>
            <ProjectCard
              className="feature"
              project={hero}
              index={1}
              sizes="(max-width: 820px) 100vw, (max-width: 1100px) 92vw, 960px"
              priority
            />
          </div>
        </section>

        <section className="wrap" aria-label="More projects">
          <div className="g12 home-pair">
            <ProjectCard
              project={left}
              index={2}
              ratio="4 / 5"
              categoryLabel={featured.left.categoryLabel}
              sizes="(max-width: 820px) 86vw, 42vw"
              style={{ gridColumn: '1 / 6' }}
            />
            <ProjectCard
              project={right}
              index={3}
              ratio="4 / 3"
              title={featured.right.title}
              image={featured.right.image}
              sizes="(max-width: 820px) 86vw, 50vw"
              style={{ gridColumn: '7 / 13', marginTop: 'clamp(120px, 18vw, 260px)' }}
            />
          </div>

          <div className="g12 home-quote">
            <div style={{ gridColumn: '1 / 7', paddingRight: 40 }} className="reveal">
              <p className="display">Every culture has something beautiful to offer.</p>
              <p className="body-text muted quote-text" style={{ marginTop: 40, maxWidth: 420, lineHeight: 1.7 }}>
                Colour, shape and texture borrowed from travels — and fitted to the way you actually live.
              </p>
              <Link href="/about/" className="ln" style={{ marginTop: 28 }}>
                About me
              </Link>
            </div>
            <ProjectCard
              project={quote}
              index={4}
              ratio="3 / 4"
              categoryLabel={featured.quote.categoryLabel}
              sizes="(max-width: 820px) 100vw, 42vw"
              style={{ gridColumn: '8 / 13' }}
            />
          </div>

          <div className="home-cats">
            <p className="lab" style={{ fontSize: 13, color: 'var(--ink)' }}>
              All projects
            </p>
            <nav aria-label="Portfolio categories">
              {categories.map((c) => (
                <Link key={c.id} href={c.href}>
                  {c.name}
                </Link>
              ))}
            </nav>
            <Link href="/portfolio/" className="ln">
              View portfolio
            </Link>
          </div>
        </section>

        <section className="wrap" style={{ marginTop: 'clamp(88px, 14vw, 200px)' }} aria-labelledby="steps-title">
          <div className="g12 home-steps-head">
            <p className="lab eyebrow" style={{ gridColumn: '1 / 4' }}>
              How we work together
            </p>
            <h2 id="steps-title" className="display" style={{ gridColumn: '4 / 13' }}>
              From a floor plan to a finished home — in five steps.
            </h2>
          </div>
          <ol className="home-steps">
            {stages.map((s, i) => (
              <li key={s.id} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                <span className="t">{s.short}</span>
              </li>
            ))}
          </ol>
          <Link href="/process/" className="ln" style={{ marginTop: 40 }}>
            See the design process
          </Link>
        </section>
      </main>
      <div style={{ marginTop: 'clamp(96px, 14vw, 200px)' }}>
        <Footer variant="home" />
      </div>
    </>
  );
}
