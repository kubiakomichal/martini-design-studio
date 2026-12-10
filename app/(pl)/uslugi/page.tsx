import { ServicesView, servicesMetadata } from '@/views/ServicesView';

export const metadata = servicesMetadata('pl');

export default function Page() {
  return <ServicesView locale="pl" />;
}
