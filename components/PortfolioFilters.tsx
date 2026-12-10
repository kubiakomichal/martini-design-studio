import Link from 'next/link';
import { getCategories, type CategoryId } from '@/lib/categories';
import { getProjects, projectsIn, pad } from '@/lib/projects';
import { getDict } from '@/lib/dict';
import { href, type Locale } from '@/lib/i18n';

export function PortfolioFilters({ locale, active }: { locale: Locale; active: CategoryId | 'all' }) {
  const t = getDict(locale);
  return (
    <nav className="filters" aria-label={t.portfolio.filters}>
      <Link href={href(locale, 'portfolio')} aria-current={active === 'all' ? 'page' : undefined} scroll={false}>
        {t.nav.allProjects} <sup>{pad(getProjects(locale).length)}</sup>
      </Link>
      {getCategories(locale).map((c) => (
        <Link key={c.id} href={c.href} aria-current={active === c.id ? 'page' : undefined} scroll={false}>
          {c.name} <sup>{pad(projectsIn(c.id, locale).length)}</sup>
        </Link>
      ))}
    </nav>
  );
}
