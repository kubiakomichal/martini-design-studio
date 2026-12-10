import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { PortfolioFilters } from '@/components/PortfolioFilters';
import { PortfolioGrid } from '@/components/PortfolioGrid';
import { projects } from '@/lib/projects';

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Houses, apartments, service spaces and single rooms — each designed around the people who use it.',
  alternates: { canonical: '/portfolio/' },
  openGraph: { title: 'Portfolio — Martini Design Studio', url: '/portfolio/' },
};

export default function PortfolioPage() {
  return (
    <>
      <SiteHeader note="Portfolio" />
      <main id="main">
        <section className="wrap">
          <div className="g12 page-head">
            <h1 className="display" style={{ gridColumn: '1 / 9' }}>
              Portfolio
            </h1>
            <p className="intro" style={{ gridColumn: '9 / 13' }}>
              Houses, apartments, service spaces and single rooms — each designed around the people who use it.
            </p>
          </div>
          <PortfolioFilters active="all" />
        </section>
        <section className="wrap" style={{ marginTop: 'clamp(48px, 5.6vw, 80px)' }} aria-label="All projects">
          <PortfolioGrid items={projects} />
        </section>
      </main>
      <div style={{ marginTop: 'clamp(96px, 12.5vw, 180px)' }}>
        <Footer />
      </div>
    </>
  );
}
