import { caseStudies, getCaseStudy } from '@/content/projects';
import { ogImage, ogSize } from '@/lib/og';

export const alt = 'Case study by Naman';
export const size = ogSize;
export const contentType = 'image/png';

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  return ogImage({
    label: `namanraj.dev / work / ${study?.kicker.toLowerCase() ?? ''}`,
    title: study?.title ?? 'Work',
    footer: 'Case study · Naman',
  });
}
