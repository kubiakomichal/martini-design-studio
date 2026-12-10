import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { ProjectCard } from '@/components/ProjectCard';
import { getCategories } from '@/lib/categories';
import { getProject } from '@/lib/projects';
import { getStages } from '@/lib/process';
import { getSite } from '@/lib/site';
import { getDict } from '@/lib/dict';
import { alternates, href, ogLocale, type Locale } from '@/lib/i18n';
import { StructuredData } from '@/components/StructuredData';

export function homeMetadata(locale: Locale): Metadata {
  return {
    title: { absolute: getDict(locale).meta.homeTitle },
    alternates: alternates(locale, 'home'),
    openGraph: { url: href(locale, 'home'), locale: ogLocale[locale] },
  };
}

/** Homepage selection — edit to feature different projects or photos. */
function featuredFor(locale: Locale) {
  const t = getDict(locale).home;
  return {
    hero: { slug: 'house-by-the-field' },
    left: { slug: 'under-the-eaves', categoryLabel: t.room },
    right: {
      slug: 'house-by-the-field',
      title: t.kitchen,
      image: { src: 'kitchen-wall', alt: t.kitchenAlt } as const,
    },
    quote: { slug: 'brick-and-oak-bathroom', categoryLabel: t.room },
  };
}

export function HomeView({ locale }: { locale: Locale }) {
  const t = getDict(locale).home;
  const site = getSite(locale);
  const featured = featuredFor(locale);
  const req = (slug: string) => {
    const p = getProject(slug, locale);
    if (!p) throw new Error(`Featured project "${slug}" not found`);
    return p;
  };
  const hero = req(featured.hero.slug);
  const left = req(featured.left.slug);
  const right = req(featured.right.slug);
  const quote = req(featured.quote.slug);

  return (
    <>
      <StructuredData locale={locale} />
      <SiteHeader locale={locale} note={site.tagline} upper={false} />
      <main id="main">
        <section className="wrap" aria-label={t.selected}>
          <div className="g12 home-hero">
            <div className="intro">
              <p className="lab eyebrow">{t.selected}</p>
              <h1 className="statement">{t.statement}</h1>
              <Link href={href(locale, 'portfolio')} className="ln" style={{ alignSelf: 'flex-start' }}>
                {t.explore}
              </Link>
            </div>
            <ProjectCard
              locale={locale}
              className="feature"
              project={hero}
              index={1}
              sizes="(max-width: 820px) 100vw, (max-width: 1100px) 92vw, 960px"
              priority
            />
          </div>
        </section>

        <section className="wrap" aria-label={t.more}>
          <div className="g12 home-pair">
            <ProjectCard
              locale={locale}
              project={left}
              index={2}
              ratio="4 / 5"
              categoryLabel={featured.left.categoryLabel}
              sizes="(max-width: 820px) 86vw, 42vw"
              style={{ gridColumn: '1 / 6' }}
            />
            <ProjectCard
              locale={locale}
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
              <p className="display">{t.quote}</p>
              <p className="body-text muted quote-text" style={{ marginTop: 40, maxWidth: 420, lineHeight: 1.7 }}>
                {t.quoteText}
              </p>
              <Link href={href(locale, 'about')} className="ln" style={{ marginTop: 28 }}>
                {t.aboutLink}
              </Link>
            </div>
            <ProjectCard
              locale={locale}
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
              {t.allProjects}
            </p>
            <nav aria-label={t.categories}>
              {getCategories(locale).map((c) => (
                <Link key={c.id} href={c.href}>
                  {c.name}
                </Link>
              ))}
            </nav>
            <Link href={href(locale, 'portfolio')} className="ln">
              {t.viewPortfolio}
            </Link>
          </div>
        </section>

        <section className="wrap" style={{ marginTop: 'clamp(88px, 14vw, 200px)' }} aria-labelledby="steps-title">
          <div className="g12 home-steps-head">
            <p className="lab eyebrow" style={{ gridColumn: '1 / 4' }}>
              {t.how}
            </p>
            <h2 id="steps-title" className="display" style={{ gridColumn: '4 / 13' }}>
              {t.steps}
            </h2>
          </div>
          <ol className="home-steps">
            {getStages(locale).map((s, i) => (
              <li key={s.id} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                <span className="t">{s.short}</span>
              </li>
            ))}
          </ol>
          <Link href={href(locale, 'process')} className="ln" style={{ marginTop: 40 }}>
            {t.seeProcess}
          </Link>
        </section>
      </main>
      <div style={{ marginTop: 'clamp(96px, 14vw, 200px)' }}>
        <Footer locale={locale} variant="home" />
      </div>
    </>
  );
}
