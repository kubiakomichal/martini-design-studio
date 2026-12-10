import { CategoryPage, categoryMetadata } from '@/components/CategoryPage';

export const metadata = categoryMetadata('commercial', 'en');

export default function Page() {
  return <CategoryPage locale="en" id="commercial" />;
}
