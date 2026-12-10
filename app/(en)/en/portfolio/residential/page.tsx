import { CategoryPage, categoryMetadata } from '@/components/CategoryPage';

export const metadata = categoryMetadata('residential', 'en');

export default function Page() {
  return <CategoryPage locale="en" id="residential" />;
}
