import { CategoryPage, categoryMetadata } from '@/components/CategoryPage';

export const metadata = categoryMetadata('individual-rooms', 'pl');

export default function Page() {
  return <CategoryPage locale="pl" id="individual-rooms" />;
}
