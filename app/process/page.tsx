import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { ProcessStages } from '@/components/ProcessStages';

export const metadata: Metadata = {
  title: 'Design Process',
  description:
    'Five steps from your floor plan to a home that is ready to build: consultation, functional layout, 3D modelling, material selection, final visualizations and technical documentation.',
  alternates: { canonical: '/process/' },
  openGraph: { title: 'Design Process — Martini Design Studio', url: '/process/' },
};

export default function ProcessPage() {
  return (
    <>
      <SiteHeader note="Design process" />
      <main id="main">
        <section className="wrap">
          <div className="g12 page-head">
            <h1 className="display" style={{ gridColumn: '1 / 9', fontSize: 'clamp(64px, 12.2vw, 176px)', lineHeight: 0.84 }}>
              Design Process
            </h1>
            <p className="intro" style={{ gridColumn: '9 / 13' }}>
              Five steps from your floor plan to a home that&apos;s ready to build. Open each one to see what happens — and what you receive.
            </p>
          </div>
        </section>
        <section className="wrap" style={{ marginTop: 'clamp(48px, 6.7vw, 96px)' }} aria-label="The five stages">
          <ProcessStages />
        </section>
        <section className="wrap" style={{ marginTop: 'clamp(72px, 9.7vw, 140px)' }}>
          <Link href="/services/" className="g12 big-link">
            <span className="lab" style={{ gridColumn: '1 / 4' }}>
              Next
            </span>
            <span className="display" style={{ gridColumn: '4 / 13' }}>
              Two ways to work with me →
            </span>
          </Link>
        </section>
      </main>
      <div style={{ marginTop: 'clamp(96px, 11vw, 160px)' }}>
        <Footer />
      </div>
    </>
  );
}
