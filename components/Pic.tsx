import Image from 'next/image';
import { isPhoto, photo, type Picture } from '@/lib/images';

interface Props {
  image: Picture;
  /** CSS aspect-ratio of the frame, e.g. "4 / 5". Omit when the parent sets the height. */
  ratio?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
  /** Decorative image (alt="") */
  decorative?: boolean;
  reveal?: boolean;
  /** Render the frame as a span (inside buttons / inline content) */
  as?: 'div' | 'span';
  /** Opens the photo in the preview viewer (needs an enclosing <Lightbox>) */
  zoom?: boolean;
  zoomLabel?: string;
}

/** Framed, cropped photo (or a clearly marked placeholder slot) */
export function Pic({ image, ratio, sizes, priority, className = '', style, decorative, reveal = true, as: Tag = 'div', zoom, zoomLabel }: Props) {
  const frameStyle: React.CSSProperties = { ...(ratio ? { aspectRatio: ratio } : {}), ...style };
  const cls = `ph ${reveal && !priority ? 'reveal' : ''} ${className}`;
  if (!isPhoto(image)) {
    return (
      <Tag className={cls} style={frameStyle}>
        <span className="slot" role="img" aria-label={`[${image.placeholder}]`}>
          {image.placeholder}
        </span>
      </Tag>
    );
  }
  const meta = photo(image.src);
  const zoomProps = zoom
    ? { 'data-zoom': image.src, 'data-alt': image.alt, role: 'button', tabIndex: 0, 'aria-label': zoomLabel ? `${zoomLabel}: ${image.alt}` : image.alt }
    : {};
  return (
    <Tag className={`${cls} ${zoom ? 'zoomable' : ''}`} style={frameStyle} {...zoomProps}>
      <Image
        src={image.src}
        alt={decorative ? '' : image.alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder={meta.blurDataURL as `data:image/${string}`}
        style={{ objectPosition: image.position ?? '50% 50%' }}
      />
    </Tag>
  );
}
