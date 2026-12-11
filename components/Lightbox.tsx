'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import imageLoader from '@/lib/image-loader';

interface Item { src: string; alt: string; caption: string }

interface Labels { close: string; prev: string; next: string; dialog: string }

/**
 * Photo preview. Wrap a page section; every element inside with `data-zoom="<photo key>"`
 * (rendered by <Pic zoom />) opens in a full-screen viewer with arrows, keyboard and swipe.
 */
export function Lightbox({ children, labels }: { children: React.ReactNode; labels: Labels }) {
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [open, setOpen] = useState<number | null>(null);

  const collect = useCallback(() => {
    const nodes = Array.from(root.current?.querySelectorAll<HTMLElement>('[data-zoom]') ?? []);
    return nodes.map((n) => ({
      src: n.dataset.zoom!,
      alt: n.dataset.alt ?? '',
      caption: n.closest('figure')?.querySelector('figcaption')?.textContent ?? '',
    }));
  }, []);

  const show = useCallback((el: HTMLElement) => {
    const list = collect();
    const idx = Array.from(root.current!.querySelectorAll('[data-zoom]')).indexOf(el);
    if (idx < 0) return;
    opener.current = el;
    setItems(list);
    setOpen(idx);
  }, [collect]);

  const close = useCallback(() => {
    setOpen(null);
    opener.current?.focus();
  }, []);

  const step = useCallback((d: number) => {
    setOpen((i) => (i === null ? i : (i + d + items.length) % items.length));
  }, [items.length]);

  // Open on click / Enter / Space
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-zoom]');
      if (t) show(t);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-zoom]');
      if (t && t === e.target) { e.preventDefault(); show(t); }
    };
    el.addEventListener('click', onClick);
    el.addEventListener('keydown', onKey);
    return () => { el.removeEventListener('click', onClick); el.removeEventListener('keydown', onKey); };
  }, [show]);

  // Keyboard, scroll lock, focus
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Tab') { e.preventDefault(); closeBtn.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open === null, close, step]); // eslint-disable-line react-hooks/exhaustive-deps

  const cur = open !== null ? items[open] : null;
  const many = items.length > 1;

  return (
    <div ref={root}>
      {children}
      {cur && open !== null && (
        <div
          className="lb"
          role="dialog"
          aria-modal="true"
          aria-label={labels.dialog}
          onClick={(e) => { if (e.target === e.currentTarget) close(); }}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (many && Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          }}
        >
          <button ref={closeBtn} className="lb-btn lb-close" onClick={close} aria-label={labels.close}>×</button>
          {many && <button className="lb-btn lb-prev" onClick={() => step(-1)} aria-label={labels.prev}>‹</button>}
          {many && <button className="lb-btn lb-next" onClick={() => step(1)} aria-label={labels.next}>›</button>}
          <figure className="lb-fig">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={cur.src} src={imageLoader({ src: cur.src, width: 1920 })} alt={cur.alt} />
            <figcaption>
              {cur.caption && <span>{cur.caption} </span>}
              {many && <span className="lb-count">{open + 1} / {items.length}</span>}
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
