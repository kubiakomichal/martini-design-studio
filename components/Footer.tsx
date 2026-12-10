import Link from 'next/link';
import { Logo } from './Logo';
import { ContactValue } from './ContactItems';
import { getSite } from '@/lib/site';
import { getDict } from '@/lib/dict';
import { href, type Locale } from '@/lib/i18n';

export function Footer({ locale, variant = 'default' }: { locale: Locale; variant?: 'home' | 'default' | 'compact' }) {
  const year = new Date().getFullYear();
  const site = getSite(locale);
  const t = getDict(locale);
  const footerNav = [
    { href: href(locale, 'portfolio'), label: t.nav.portfolio },
    { href: href(locale, 'about'), label: t.nav.about },
    { href: href(locale, 'process'), label: t.nav.process },
    { href: href(locale, 'services'), label: t.nav.services },
    { href: href(locale, 'contact'), label: t.nav.contact },
  ];
  if (variant === 'compact') {
    return (
      <footer className="site-footer">
        <div className="wrap footer-compact">
          <Logo locale={locale} />
          <nav aria-label={t.footer.label}>
            {footerNav.slice(0, 4).map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
          <p style={{ color: 'var(--on-ink-muted)' }}>© {year} Martini Design Studio</p>
        </div>
      </footer>
    );
  }
  return (
    <footer className={`site-footer ${variant === 'home' ? 'is-home' : ''}`}>
      <div className="wrap footer-inner">
        {variant === 'home' && (
          <p className="lab eyebrow" style={{ color: 'var(--on-ink-muted)' }}>
            {t.footer.start}
          </p>
        )}
        <Link href={href(locale, 'contact')} className="footer-cta">
          {t.footer.cta}
        </Link>
        <div className="footer-grid">
          <Logo locale={locale} />
          <p>
            {site.location.town}, {site.location.region}
            <br />
            {site.location.reach}
          </p>
          <p>
            <ContactValue item={site.phone} />
            <br />
            <ContactValue item={site.email} />
          </p>
          <p>
            Instagram
            <br />
            <ContactValue item={site.instagram} />
          </p>
        </div>
        <div className="footer-bottom">
          <nav aria-label={t.footer.label}>
            {footerNav.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
          <p>© {year} Martini Design Studio</p>
        </div>
      </div>
    </footer>
  );
}
