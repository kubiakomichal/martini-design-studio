import { CategoryPage, categoryMetadata } from '@/components/CategoryPage';

export const metadata = categoryMetadata('residential', 'pl');

export default function Page() {
  return <CategoryPage locale="pl" id="residential" />;
}
