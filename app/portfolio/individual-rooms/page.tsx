import type { Metadata } from 'next';
import { CategoryPage, categoryMetadata } from '@/components/CategoryPage';

export const metadata: Metadata = categoryMetadata('individual-rooms');

export default function Page() {
  return <CategoryPage id="individual-rooms" />;
}
