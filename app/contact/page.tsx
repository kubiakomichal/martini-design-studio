import { Suspense } from 'react';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { ContactForm } from '@/components/ContactForm';
import { ContactValue } from '@/components/ContactItems';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Tell me about your project — attach a floor plan or a simple sketch. I usually respond within 24 hours. Martini Design Studio, Zduńska Wola, working across Poland and abroad.',
  alternates: { canonical: '/contact/' },
  openGraph: { title: 'Contact — Martini Design Studio', url: '/contact/' },
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader note="Services & contact" />
      <main id="main">
        <section className="wrap g12 contact-grid">
          <div className="contact-aside">
            <p className="lab">Contact</p>
            <h1 className="display">Let&apos;s create something meaningful.</h1>
            <p style={{ fontSize: 17, lineHeight: 1.7, fontWeight: 500 }}>
              I usually respond within {site.responseTime}. Tell me a little about your project — the more details you share, the better I can
              understand your needs.
            </p>
            <dl className="contact-dl">
              <dt>Phone</dt>
              <dd><ContactValue item={site.phone} /></dd>
              <dt>Email</dt>
              <dd><ContactValue item={site.email} /></dd>
              <dt>Instagram</dt>
              <dd><ContactValue item={site.instagram} /></dd>
              <dt>Studio</dt>
              <dd>{site.location.town} — working across Poland &amp; abroad</dd>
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
                <p style={{ fontSize: 16, fontWeight: 600 }}>Attach a floor plan if you have one.</p>
                <p style={{ fontSize: 14, lineHeight: 1.7 }}>It doesn&apos;t need to be professional — a simple hand-drawn sketch is perfectly fine.</p>
              </div>
            </div>
          </div>
          <div className="contact-form-col" id="enquiry" style={{ scrollMarginTop: 24 }}>
            <Suspense fallback={<div className="ok" aria-busy="true" style={{ minHeight: 600 }} />}>
              <ContactForm />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer variant="compact" />
    </>
  );
}
