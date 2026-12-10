import type { Metadata } from 'next';
import { CategoryPage, categoryMetadata } from '@/components/CategoryPage';

export const metadata: Metadata = categoryMetadata('residential');

export default function Page() {
  return <CategoryPage id="residential" />;
}
