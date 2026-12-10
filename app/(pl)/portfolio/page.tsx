import { PortfolioView, portfolioMetadata } from '@/views/PortfolioView';

export const metadata = portfolioMetadata('pl');

export default function Page() {
  return <PortfolioView locale="pl" />;
}
