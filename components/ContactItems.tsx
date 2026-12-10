import { site } from '@/lib/site';

/** Renders a contact detail as a link once a real href is configured, otherwise as text. */
export function ContactValue({ item }: { item: { label: string; href: string | null } }) {
  if (!item.href) return <span>{item.label}</span>;
  const external = item.href.startsWith('http');
  return (
    <a href={item.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {item.label}
    </a>
  );
}

export const contact = { phone: site.phone, email: site.email, instagram: site.instagram };
