import { ProjectView, projectMetadata, projectStaticParams } from '@/views/ProjectView';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = projectStaticParams;
export const generateMetadata = ({ params }: Props) => projectMetadata(params, 'en');

export default function Page({ params }: Props) {
  return <ProjectView params={params} locale="en" />;
}
