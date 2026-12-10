import Link from 'next/link';
import { categories, type CategoryId } from '@/lib/categories';
import { projects, projectsIn, pad } from '@/lib/projects';

export function PortfolioFilters({ active }: { active: CategoryId | 'all' }) {
  return (
    <nav className="filters" aria-label="Portfolio categories">
      <Link href="/portfolio/" aria-current={active === 'all' ? 'page' : undefined} scroll={false}>
        All Projects <sup>{pad(projects.length)}</sup>
      </Link>
      {categories.map((c) => (
        <Link key={c.id} href={c.href} aria-current={active === c.id ? 'page' : undefined} scroll={false}>
          {c.name} <sup>{pad(projectsIn(c.id).length)}</sup>
        </Link>
      ))}
    </nav>
  );
}
