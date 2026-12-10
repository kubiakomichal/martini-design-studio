import Link from 'next/link';

export function Logo({ asLink = true, className = '' }: { asLink?: boolean; className?: string }) {
  const inner = (
    <>
      <span>MARTINI</span>{' '}
      <span>DESIGN</span>{' '}
      <span className="light">STUDIO</span>
    </>
  );
  if (!asLink)
    return (
      <span className={`logo ${className}`} aria-label="Martini Design Studio" role="img">
        {inner}
      </span>
    );
  return (
    <Link href="/" className={`logo ${className}`}>
      {inner}
      <span className="sr-only"> — home</span>
    </Link>
  );
}
