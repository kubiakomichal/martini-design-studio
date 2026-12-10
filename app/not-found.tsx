import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap nf">
        <p className="lab">Error 404</p>
        <h1 className="display">This room doesn&apos;t exist.</h1>
        <p className="lead" style={{ maxWidth: 560 }}>
          The page may have moved, or the address has a typo.
        </p>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
          <Link href="/" className="ln">Back to the homepage</Link>
          <Link href="/portfolio/" className="ln">See the portfolio</Link>
        </div>
      </main>
      <Footer variant="compact" />
    </>
  );
}
