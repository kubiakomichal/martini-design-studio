import { HomeView, homeMetadata } from '@/views/HomeView';

export const metadata = homeMetadata('pl');

export default function Page() {
  return <HomeView locale="pl" />;
}
