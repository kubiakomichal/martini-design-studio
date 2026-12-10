import { CategoryPage, categoryMetadata } from '@/components/CategoryPage';

export const metadata = categoryMetadata('commercial', 'pl');

export default function Page() {
  return <CategoryPage locale="pl" id="commercial" />;
}
