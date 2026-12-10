'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Logo } from './Logo';
import { ContactValue } from './ContactItems';
import { LangSwitch } from './LangSwitch';
import { getCategories } from '@/lib/categories';
import { getSite } from '@/lib/site';
import { getDict } from '@/lib/dict';
import { href, pageOf, type Locale } from '@/lib/i18n';
import type { PhotoKey } from '@/lib/images';

type Key = 'portfolio' | 'about' | 'process' | 'services';

function menuItems(locale: Locale) {
  const t = getDict(locale);
  const items: { key: Key; href: string; label: string; preview: PhotoKey; caption: string }[] = [
    { key: 'portfolio', href: href(locale, 'portfolio'), label: t.nav.portfolio, preview: 'kitchen-open-plan', caption: t.menu.captions.portfolio },
    { key: 'about', href: href(locale, 'about'), label: t.nav.about, preview: 'bathroom-attic', caption: t.menu.captions.about },
    { key: 'process', href: href(locale, 'process'), label: t.nav.process, preview: 'kitchen-wall', caption: t.menu.captions.process },
    { key: 'services', href: href(locale, 'services'), label: t.nav.servicesContact, preview: 'bathroom-brick', caption: t.menu.captions.services },
  ];
  return items;
}

function sectionOf(path: string): Key | null {
  const page = pageOf(path);
  if (!page) return null;
  if ('project' in page) return 'portfolio';
  switch (page.key) {
    case 'portfolio': case 'residential': case 'commercial': case 'individual-rooms': return 'portfolio';
    case 'about': return 'about';
    case 'process': return 'process';
    case 'services': case 'contact': return 'services';
    default: return null;
  }
}

export function SiteHeader({ locale, note, upper = true }: { locale: Locale; note?: string; upper?: boolean }) {
  const pathname = usePathname() || '/';
  const current = sectionOf(pathname);
  const t = getDict(locale);
  const site = getSite(locale);
  const categories = getCategories(locale);
  const items = menuItems(locale);
  const portfolioHref = href(locale, 'portfolio');
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<Key>(current ?? 'portfolio');
  const burgerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) requestAnimationFrame(() => burgerRef.current?.focus());
  }, []);

  // Close when navigating
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    if (!open) return;
    setHover(current ?? 'portfolio');
    const t = window.setTimeout(() => closeRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab' && menuRef.current) {
        const f = menuRef.current.querySelectorAll<HTMLElement>('a[href], button');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('menu-open');
    };
  }, [open, close, current]);

  const active = items.find((i) => i.key === hover) ?? items[0];

  return (
    <>
      <header className="wrap site-header">
        <Logo locale={locale} />
        <div className="header-right">
          {note && <p className={`header-note hide-m ${upper ? 'upper' : ''}`}>{note}</p>}
          <LangSwitch locale={locale} />
          <button
            ref={burgerRef}
            type="button"
            className="burger"
            aria-label={t.menu.open}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        id="site-menu"
        ref={menuRef}
        className={`menu ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={t.menu.dialog}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="menu-preview" aria-hidden="true">
          <div className="ph">
            {open && (
              <Image
                key={active.preview}
                src={active.preview}
                alt=""
                fill
                sizes="36vw"
                style={{ objectFit: 'cover' }}
              />
            )}
          </div>
          <p className="menu-caption">{active.caption}</p>
        </div>
        <div className="menu-main">
          <div className="menu-top">
            <Logo locale={locale} />
            <button ref={closeRef} type="button" className="close-x" aria-label={t.menu.close} onClick={() => close()}>
              <span />
              <span />
            </button>
          </div>
          <nav className="menu-nav" aria-label={t.menu.main}>
            {items.map((item, i) => (
              <div key={item.key} className="stagger">
                <Link
                  href={item.href}
                  className={`menu-item ${hover === item.key ? 'is-active' : ''}`}
                  aria-current={current === item.key ? 'page' : undefined}
                  onMouseEnter={() => setHover(item.key)}
                  onFocus={() => setHover(item.key)}
                  onClick={() => close(false)}
                >
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="l">{item.label}</span>
                </Link>
                {item.key === 'portfolio' && (
                  <div className="menu-sub">
                    <Link href={portfolioHref} aria-current={pathname === portfolioHref || pathname + '/' === portfolioHref ? 'page' : undefined} onClick={() => close(false)} onFocus={() => setHover('portfolio')}>
                      {t.nav.allProjects}
                    </Link>
                    {categories.map((c) => (
                      <Link
                        key={c.id}
                        href={c.href}
                        aria-current={pathname.startsWith(c.href.replace(/\/$/, '')) ? 'page' : undefined}
                        onClick={() => close(false)}
                        onFocus={() => setHover('portfolio')}
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="menu-foot">
            <span>{site.location.town} — {site.location.short}</span>
            <ContactValue item={site.phone} />
            <ContactValue item={site.email} />
            <span>
              Instagram <ContactValue item={site.instagram} />
            </span>
            <LangSwitch locale={locale} className="in-menu" />
          </div>
        </div>
      </div>
    </>
  );
}
