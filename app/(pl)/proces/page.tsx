import { ProcessView, processMetadata } from '@/views/ProcessView';

export const metadata = processMetadata('pl');

export default function Page() {
  return <ProcessView locale="pl" />;
}
