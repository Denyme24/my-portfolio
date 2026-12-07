import type { Metadata } from 'next';
import Link from 'next/link';
import { Download } from 'lucide-react';

import { PrintButton } from '@/components/print-button';
import { Button } from '@/components/ui/button';
import { experience } from '@/content/experience';
import { profile } from '@/content/profile';
import { caseStudies } from '@/content/projects';
import { recognition } from '@/content/recognition';
import { getOssData, summarise } from '@/lib/github';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'Resume of Naman Raj, backend and infrastructure engineer: experience, open-source contributions, projects and skills.',
  alternates: { canonical: '/resume' },
};

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="label border-b border-dashed border-fg/30 pb-2 !text-sun print:border-solid print:!text-fg">
      {children}
    </h2>
  );
}

export default async function ResumePage() {
  const oss = await getOssData();
  const projects = summarise(oss.prs).filter((project) => project.merged > 0);

  return (
    <div className="container-page py-12 print:py-0">
      <div className="mx-auto max-w-3xl">
        <header className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {profile.fullName}
            </h1>
            <p className="mt-1 text-lg text-accent">{profile.role}</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-muted">
              <li>{profile.location}</li>
              <li>
                <a href={`mailto:${profile.email}`} className="hover:text-fg">
                  {profile.email}
                </a>
              </li>
              <li>
                <a href="https://namanraj.dev" className="hover:text-fg">
                  namanraj.dev
                </a>
              </li>
              <li>
                <a href={profile.links.github} className="hover:text-fg">
                  github.com/Denyme24
                </a>
              </li>
              <li>
                <a href={profile.links.linkedin} className="hover:text-fg">
                  linkedin.com/in/namanraj24
                </a>
              </li>
            </ul>
          </div>
          <div className="no-print flex gap-2">
            <Button asChild>
              <a href={profile.links.resumePdf} download>
                <Download className="h-4 w-4" aria-hidden />
                PDF
              </a>
            </Button>
            <PrintButton />
          </div>
        </header>

        <section className="mt-10" aria-label="Experience">
          <Heading>Experience</Heading>
          {experience.map((item) => (
            <div key={`${item.company}-${item.period}`} className="mt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-semibold">{item.company}</h3>
                <p className="font-mono text-xs text-muted">{item.period}</p>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <p className="text-sm text-accent">{item.role}</p>
                <p className="font-mono text-xs text-muted">{item.location}</p>
              </div>
              <ul className="prose-cs">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="!text-sm !leading-6">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-10" aria-label="Open source">
          <Heading>Open source</Heading>
          <p className="mt-4 text-sm leading-6 text-fg/90">
            Merged pull requests in{' '}
            {projects
              .map((project) =>
                project.cncf ? `${project.name} (CNCF)` : project.name,
              )
              .join(', ')}
            .{' '}
            <Link href="/open-source" className="link">
              Full list
            </Link>
          </p>
        </section>

        <section className="mt-10" aria-label="Projects">
          <Heading>Projects</Heading>
          {caseStudies
            .filter((study) => study.slug !== 'openeverest-plugin-playground')
            .map((study) => (
              <div key={study.slug} className="mt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold">
                    <a
                      href={`/work/${study.slug}`}
                      className="hover:text-accent"
                    >
                      {study.title}
                    </a>
                  </h3>
                  <p className="font-mono text-xs text-muted">{study.period}</p>
                </div>
                <p className="mt-1 text-sm leading-6 text-fg/90">
                  {study.summary}
                </p>
                <p className="mt-1 font-mono text-xs text-muted">
                  {study.stack.join(' · ')}
                </p>
              </div>
            ))}
        </section>

        <section className="mt-10" aria-label="Recognition">
          <Heading>Recognition</Heading>
          <ul className="prose-cs">
            {recognition.map((item) => (
              <li key={item.title} className="!text-sm !leading-6">
                <strong className="font-semibold">{item.title}</strong>.{' '}
                {item.meta}.
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10" aria-label="Skills">
          <Heading>Skills</Heading>
          <dl className="mt-4 space-y-2 text-sm">
            {profile.skills.map((group) => (
              <div
                key={group.group}
                className="grid gap-x-6 sm:grid-cols-[9rem_minmax(0,1fr)]"
              >
                <dt className="font-mono text-xs leading-6 text-muted">
                  {group.group}
                </dt>
                <dd className="leading-6 text-fg/90">
                  {group.items.join(', ')}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-10" aria-label="Education">
          <Heading>Education</Heading>
          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="font-semibold">{profile.education.school}</h3>
            <p className="font-mono text-xs text-muted">
              {profile.education.period}
            </p>
          </div>
          <p className="text-sm text-fg/90">
            {profile.education.degree} · {profile.education.detail}
          </p>
        </section>
      </div>
    </div>
  );
}
