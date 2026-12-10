import { release } from '@/lib/release';

/** Small, fixed label on non-production builds so testers always know which build they are looking at. */
export function EnvBadge() {
  if (release.env === 'production') return null;
  const date = release.builtAt ? release.builtAt.slice(0, 16).replace('T', ' ') + ' UTC' : '';
  return (
    <p className="env-badge" role="note" title={date ? `Built ${date}` : undefined}>
      {release.env.toUpperCase()} · v{release.version}
    </p>
  );
}
