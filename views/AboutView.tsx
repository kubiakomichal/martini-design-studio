import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { Pic } from '@/components/Pic';
import { getSite } from '@/lib/site';
import { getDict } from '@/lib/dict';
import { alternates, href, localize, ogLocale, type Locale } from '@/lib/i18n';

const TEXT = {
  title: { pl: 'O mnie', en: 'About Me' },
  description: {
    pl: 'Poznaj osobę stojącą za Martini Design Studio — studiem ze Zduńskiej Woli, które projektuje domy w całej Polsce i za granicą, czerpiąc z podróży, różnych kultur, koloru i nieoczywistych form.',
    en: 'The designer behind Martini Design Studio — based in Zduńska Wola, Łódź Voivodeship, designing homes across Poland and abroad, inspired by travel, cultures, colour and unconventional forms.',
  },
  hi: { pl: 'Cześć, nazywam się {name} i projektuję wnętrza w Martini Design Studio.', en: "Hi, I'm {name} — the designer behind Martini Design Studio." },
  live: {
    pl: 'Mieszkam i pracuję w Zduńskiej Woli, niewielkim mieście w województwie łódzkim — a projektuję domy dla klientów z całej Polski i z zagranicy.',
    en: 'I live and work in Zduńska Wola, a small town in the Łódź Voivodeship — and I design homes for clients all over Poland and abroad.',
  },
  travel: {
    pl: 'Podróżuję, kiedy tylko mogę. Każda kultura, którą poznaję, ma w sobie coś pięknego: kolor, rzemiosło, sposób spotykania się przy stole. Te chwile znajdują swoje miejsce w moich projektach.',
    en: 'I travel whenever I can. Every culture I meet has something beautiful to offer: a colour, a craft, a way of gathering around a table. Those moments find their way into my work.',
  },
  values: [
    {
      color: 'var(--accent-plum)',
      title: { pl: 'Prawdziwe domy dla prawdziwych ludzi', en: 'Real homes for real people' },
      text: {
        pl: 'Projektuję dla codziennego życia — porannego pośpiechu, długich kolacji, butów przy drzwiach. Dom musi działać tak dobrze, jak wygląda, i to nie tylko na zdjęciach.',
        en: 'I design for everyday life — the morning rush, the long dinners, the shoes by the door. A home has to work as well as it looks, not only in photographs.',
      },
    },
    {
      color: 'var(--accent-olive)',
      title: { pl: 'Inspiracje z innych kultur', en: 'Inspired by other cultures' },
      text: {
        pl: 'Podróże uczą mnie patrzeć. Przywożę pomysły z różnych miejsc i przekładam je na wnętrza, które są osobiste — nigdy tematyczne.',
        en: 'Travel keeps my eyes open. I bring ideas home from different places and translate them into rooms that feel personal — never themed.',
      },
    },
    {
      color: 'var(--accent-slate)',
      title: { pl: 'Nie boję się eksperymentować', en: 'Not afraid to experiment' },
      text: {
        pl: 'Kolor, kształt, faktura, nieoczywiste połączenia — lubię próbować nowych rzeczy. Zawsze w zgodzie z tym, jak chcesz się czuć w domu.',
        en: 'Colour, shape, texture, unexpected combinations — I like to try things. Always in service of how you want to feel at home.',
      },
    },
  ],
};

export function aboutMetadata(locale: Locale): Metadata {
  const t = localize(TEXT, locale);
  return {
    title: t.title,
    description: t.description,
    alternates: alternates(locale, 'about'),
    openGraph: { title: `${t.title} — Martini Design Studio`, url: href(locale, 'about'), locale: ogLocale[locale] },
  };
}

const palette = [
  { bg: 'var(--accent-plum)', fg: '#F1EAE6', code: 'NCS S 6030-R10B' },
  { bg: 'var(--accent-umber)', fg: '#F1EAE6', code: 'NCS S 7020-Y30R' },
  { bg: 'var(--accent-olive)', fg: '#F1EFE6', code: 'NCS S 6020-G50Y' },
  { bg: 'var(--accent-slate)', fg: '#EEF0F2', code: 'NCS S 6010-R90B' },
];

export function AboutView({ locale }: { locale: Locale }) {
  const t = localize(TEXT, locale);
  const d = getDict(locale);
  const site = getSite(locale);
  const values = t.values;
  return (
    <>
      <SiteHeader locale={locale} note={d.notes.about} />
      <main id="main">
        <section className="wrap">
          <div className="g12" style={{ alignItems: 'center' }}>
            <div className="about-portrait" style={{ gridColumn: '1 / 7' }}>
              {/* Replace with the designer's portrait: add the photo to assets/photos and use { src: 'portrait', alt: '…' } */}
              <Pic image={{ placeholder: d.about.portrait }} sizes="(max-width: 820px) 100vw, 46vw" reveal={false} />
            </div>
            <div className="about-intro" style={{ gridColumn: '8 / 13' }}>
              <p className="lab">{d.notes.about}</p>
              <h1 className="display">{d.about.title}</h1>
              <p style={{ fontSize: 20, lineHeight: 1.5, fontWeight: 500, textWrap: 'pretty' }}>
                {t.hi.replace('{name}', site.designerName)}
              </p>
              <p className="body-text">
                {t.live}
              </p>
              <p className="body-text">
                {t.travel}
              </p>
            </div>
          </div>
        </section>

        <section className="wrap" style={{ marginTop: 'clamp(96px, 12.5vw, 180px)' }} aria-labelledby="beliefs">
          <div className="g12" style={{ alignItems: 'end', marginBottom: 56 }}>
            <p className="lab" style={{ gridColumn: '1 / 4' }}>
              {d.about.beliefLabel}
            </p>
            <h2 id="beliefs" className="display" style={{ gridColumn: '4 / 13', fontSize: 'clamp(40px, 4.4vw, 64px)', lineHeight: 0.95 }}>
              {d.about.belief}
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
              <p className="lab">{d.about.approachLabel}</p>
              <h2 className="display">{d.about.approach}</h2>
              <p style={{ maxWidth: 460, fontSize: 16, lineHeight: 1.75 }}>
                {d.about.approachText}
              </p>
              <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
                <Link href={href(locale, 'process')} className="ln">
                  {d.about.seeHow}
                </Link>
                <Link href={href(locale, 'contact')} className="ln">
                  {d.about.contact}
                </Link>
              </div>
            </div>
            <Pic
              image={{ src: 'bathroom-attic', alt: d.about.imageAlt }}
              ratio="4 / 5"
              sizes="(max-width: 820px) 100vw, 40vw"
              style={{ gridColumn: '8 / 13' }}
            />
          </div>
        </section>

        <section className="wrap" style={{ marginTop: 'clamp(72px, 8.3vw, 120px)' }} aria-labelledby="colours">
          <h2 id="colours" className="lab" style={{ marginBottom: 20 }}>
            {d.about.colours}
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
        <Footer locale={locale} />
      </div>
    </>
  );
}
