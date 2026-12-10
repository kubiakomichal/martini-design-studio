import { CategoryPage, categoryMetadata } from '@/components/CategoryPage';

export const metadata = categoryMetadata('individual-rooms', 'en');

export default function Page() {
  return <CategoryPage locale="en" id="individual-rooms" />;
}
