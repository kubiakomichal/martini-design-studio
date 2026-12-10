import { RootDocument, rootMetadata, rootViewport } from '@/views/RootDocument';

export const metadata = rootMetadata('pl');
export const viewport = rootViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="pl">{children}</RootDocument>;
}
