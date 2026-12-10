import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { Pic } from '@/components/Pic';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Me',
  description:
    'The designer behind Martini Design Studio — based in Zduńska Wola, Łódź Voivodeship, designing homes across Poland and abroad, inspired by travel, cultures, colour and unconventional forms.',
  alternates: { canonical: '/about/' },
  openGraph: { title: 'About Me — Martini Design Studio', url: '/about/' },
};

const values = [
  {
    color: 'var(--accent-plum)',
    title: 'Real homes for real people',
    text: 'I design for everyday life — the morning rush, the long dinners, the shoes by the door. A home has to work as well as it looks, not only in photographs.',
  },
  {
    color: 'var(--accent-olive)',
    title: 'Inspired by other cultures',
    text: 'Travel keeps my eyes open. I bring ideas home from different places and translate them into rooms that feel personal — never themed.',
  },
  {
    color: 'var(--accent-slate)',
    title: 'Not afraid to experiment',
    text: 'Colour, shape, texture, unexpected combinations — I like to try things. Always in service of how you want to feel at home.',
  },
];

const palette = [
  { bg: 'var(--accent-plum)', fg: '#F1EAE6', code: 'NCS S 6030-R10B' },
  { bg: 'var(--accent-umber)', fg: '#F1EAE6', code: 'NCS S 7020-Y30R' },
  { bg: 'var(--accent-olive)', fg: '#F1EFE6', code: 'NCS S 6020-G50Y' },
  { bg: 'var(--accent-slate)', fg: '#EEF0F2', code: 'NCS S 6010-R90B' },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader note="About me" />
      <main id="main">
        <section className="wrap">
          <div className="g12" style={{ alignItems: 'center' }}>
            <div className="about-portrait" style={{ gridColumn: '1 / 7' }}>
              {/* Replace with the designer's portrait: add the photo to assets/photos and use { src: 'portrait', alt: '…' } */}
              <Pic image={{ placeholder: 'Portrait photo' }} sizes="(max-width: 820px) 100vw, 46vw" reveal={false} />
            </div>
            <div className="about-intro" style={{ gridColumn: '8 / 13' }}>
              <p className="lab">About me</p>
              <h1 className="display">Homes, not stage sets.</h1>
              <p style={{ fontSize: 20, lineHeight: 1.5, fontWeight: 500, textWrap: 'pretty' }}>
                Hi, I&apos;m {site.designerName} — the designer behind Martini Design Studio.
              </p>
              <p className="body-text">
                I live and work in {site.location.town}, a small town in the {site.location.region} — and I design homes for clients all over
                Poland and abroad.
              </p>
              <p className="body-text">
                I travel whenever I can. Every culture I meet has something beautiful to offer: a colour, a craft, a way of gathering around a
                table. Those moments find their way into my work.
              </p>
            </div>
          </div>
        </section>

        <section className="wrap" style={{ marginTop: 'clamp(96px, 12.5vw, 180px)' }} aria-labelledby="beliefs">
          <div className="g12" style={{ alignItems: 'end', marginBottom: 56 }}>
            <p className="lab" style={{ gridColumn: '1 / 4' }}>
              What I believe
            </p>
            <h2 id="beliefs" className="display" style={{ gridColumn: '4 / 13', fontSize: 'clamp(40px, 4.4vw, 64px)', lineHeight: 0.95 }}>
              Spaces that reflect who you are and how you live.
            </h2>
          </div>
          <div className="values">
            {values.map((v, i) => (
              <article key={v.title} className="value reveal" style={{ borderTopColor: v.color, transitionDelay: `${i * 90}ms` }}>
                <p className="num" style={{ fontSize: 18, letterSpacing: '0.12em' }}>
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 style={{ fontSize: 20, fontWeight: 600 }}>{v.title}</h3>
                <p className="body-text" style={{ fontSize: 15 }}>
                  {v.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="approach" style={{ marginTop: 'clamp(96px, 12.5vw, 180px)' }}>
          <div className="wrap g12" style={{ paddingTop: 'clamp(72px, 8.3vw, 120px)', paddingBottom: 'clamp(72px, 8.3vw, 120px)', alignItems: 'center' }}>
            <div style={{ gridColumn: '1 / 7', display: 'flex', flexDirection: 'column', gap: 36 }}>
              <p className="lab">My approach</p>
              <h2 className="display">A home where you genuinely feel at home.</h2>
              <p style={{ maxWidth: 460, fontSize: 16, lineHeight: 1.75 }}>
                Every project starts with you — your habits, your routines, the things you love. The design follows from there.
              </p>
              <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
                <Link href="/process/" className="ln">
                  See how I work
                </Link>
                <Link href="/contact/" className="ln">
                  Get in touch
                </Link>
              </div>
            </div>
            <Pic
              image={{ src: 'bathroom-attic', alt: 'Attic bathroom with warm oak and soft wall lights' }}
              ratio="4 / 5"
              sizes="(max-width: 820px) 100vw, 40vw"
              style={{ gridColumn: '8 / 13' }}
            />
          </div>
        </section>

        <section className="wrap" style={{ marginTop: 'clamp(72px, 8.3vw, 120px)' }} aria-labelledby="colours">
          <h2 id="colours" className="lab" style={{ marginBottom: 20 }}>
            Studio colours
          </h2>
          <div className="palette">
            {palette.map((c) => (
              <div key={c.code} style={{ background: c.bg, color: c.fg }}>
                {c.code}
              </div>
            ))}
          </div>
        </section>
      </main>
      <div style={{ marginTop: 'clamp(96px, 12.5vw, 180px)' }}>
        <Footer />
      </div>
    </>
  );
}
