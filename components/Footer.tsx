import Link from 'next/link';
import { Logo } from './Logo';
import { ContactValue } from './ContactItems';
import { site } from '@/lib/site';

const footerNav = [
  { href: '/portfolio/', label: 'Portfolio' },
  { href: '/about/', label: 'About Me' },
  { href: '/process/', label: 'Design Process' },
  { href: '/services/', label: 'Services' },
  { href: '/contact/', label: 'Contact' },
];

export function Footer({ variant = 'default' }: { variant?: 'home' | 'default' | 'compact' }) {
  const year = new Date().getFullYear();
  if (variant === 'compact') {
    return (
      <footer className="site-footer">
        <div className="wrap footer-compact">
          <Logo />
          <nav aria-label="Footer">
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
            Start a project
          </p>
        )}
        <Link href="/contact/" className="footer-cta">
          Let&apos;s create something meaningful.
        </Link>
        <div className="footer-grid">
          <Logo />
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
          <nav aria-label="Footer">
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
