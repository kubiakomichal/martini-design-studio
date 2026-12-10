import type { Metadata } from 'next';
import { RootDocument, rootMetadata } from '@/views/RootDocument';
import { NotFoundView } from '@/views/NotFoundView';

/** 404 page for unmatched addresses (both languages; Polish is the default). */
export const metadata: Metadata = { ...rootMetadata('pl'), title: '404 — Martini Design Studio' };

export default function GlobalNotFound() {
  return (
    <RootDocument locale="pl">
      <div className="page">
        <NotFoundView locale="pl" />
      </div>
    </RootDocument>
  );
}
