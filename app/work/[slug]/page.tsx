import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CaseStudyArticle } from '@/components/case-study-article';
import { caseStudies, getCaseStudy } from '@/content/projects';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      title: study.title,
      description: study.summary,
      type: 'article',
    },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.indexOf(study);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <CaseStudyArticle
      study={study}
      label={`work / ${study.kicker.toLowerCase()}`}
      back={{ label: 'all work', href: '/work' }}
      next={{ label: `next: ${next.title}`, href: `/work/${next.slug}` }}
    />
  );
}
