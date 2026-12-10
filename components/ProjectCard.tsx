import Link from 'next/link';
import { Pic } from './Pic';
import { getCategory } from '@/lib/categories';
import { pad, projectHref, type Project } from '@/lib/projects';
import type { Picture } from '@/lib/images';
import type { Locale } from '@/lib/i18n';

interface Props {
  locale: Locale;
  project: Project;
  index: number;
  ratio?: string;
  /** Fixed frame height instead of an aspect ratio (homepage feature) */
  height?: string;
  sizes: string;
  image?: Picture;
  title?: string;
  showLocation?: boolean;
  categoryLabel?: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function ProjectCard({
  locale, project, index, ratio, height, sizes, image, title, showLocation, categoryLabel, priority, className = '', style,
}: Props) {
  const cat = getCategory(project.category, locale);
  return (
    <Link href={projectHref(project, locale)} className={`proj ${className}`} style={style}>
      <Pic image={image ?? project.cover} ratio={ratio} style={height ? { height } : undefined} sizes={sizes} priority={priority} />
      <div className="card-meta">
        <div>
          <p className="card-title">
            <span className="num">{pad(index)}</span>
            <span className="t">{title ?? project.title}</span>
          </p>
          {showLocation && <p className="card-loc">{project.location}</p>}
        </div>
        <p className="card-cat">{categoryLabel ?? cat.label}</p>
      </div>
    </Link>
  );
}
