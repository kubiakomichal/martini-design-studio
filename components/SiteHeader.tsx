'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Logo } from './Logo';
import { ContactValue } from './ContactItems';
import { categories } from '@/lib/categories';
import { site } from '@/lib/site';
import type { PhotoKey } from '@/lib/images';

type Key = 'portfolio' | 'about' | 'process' | 'services';

const items: { key: Key; href: string; label: string; preview: PhotoKey; caption: string }[] = [
  { key: 'portfolio', href: '/portfolio/', label: 'Portfolio', preview: 'kitchen-open-plan', caption: 'House by the Field — Residential' },
  { key: 'about', href: '/about/', label: 'About Me', preview: 'bathroom-attic', caption: 'Under the Eaves — Individual room' },
  { key: 'process', href: '/process/', label: 'Design Process', preview: 'kitchen-wall', caption: 'Stage 03 — 3D modelling' },
  { key: 'services', href: '/services/', label: 'Services & Contact', preview: 'bathroom-brick', caption: 'Brick & Oak Bathroom — Individual room' },
];

function sectionOf(path: string): Key | null {
  if (path.startsWith('/portfolio')) return 'portfolio';
  if (path.startsWith('/about')) return 'about';
  if (path.startsWith('/process')) return 'process';
  if (path.startsWith('/services') || path.startsWith('/contact')) return 'services';
  return null;
}

export function SiteHeader({ note, upper = true }: { note?: string; upper?: boolean }) {
  const pathname = usePathname() || '/';
  const current = sectionOf(pathname);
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
        <Logo />
        <div className="header-right">
          {note && <p className={`header-note hide-m ${upper ? 'upper' : ''}`}>{note}</p>}
          <button
            ref={burgerRef}
            type="button"
            className="burger"
            aria-label="Open menu"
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
        aria-label="Site menu"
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
            <Logo />
            <button ref={closeRef} type="button" className="close-x" aria-label="Close menu" onClick={() => close()}>
              <span />
              <span />
            </button>
          </div>
          <nav className="menu-nav" aria-label="Main">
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
                    <Link href="/portfolio/" aria-current={pathname === '/portfolio/' || pathname === '/portfolio' ? 'page' : undefined} onClick={() => close(false)} onFocus={() => setHover('portfolio')}>
                      All Projects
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
            <span>{site.location.town} — Poland &amp; abroad</span>
            <ContactValue item={site.phone} />
            <ContactValue item={site.email} />
            <span>
              Instagram <ContactValue item={site.instagram} />
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
