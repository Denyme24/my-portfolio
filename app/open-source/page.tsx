import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';

import { PageHeader } from '@/components/page-header';
import { Sketch } from '@/components/sketch/sketch';
import { ossHighlights } from '@/content/oss';
import { getOssData, summarise } from '@/lib/github';
import { formatDate } from '@/lib/site';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Open source',
  description:
    'Every merged pull request in Antrea, Karmada, Cartography, OpenEverest, Kubeflow and CARE, with write-ups of the ones worth reading.',
  alternates: { canonical: '/open-source' },
};

export default async function OpenSourcePage() {
  const oss = await getOssData();
  const projects = summarise(oss.prs).filter((project) => project.merged > 0);

  return (
    <>
      <PageHeader
        label="open source"
        title="Pull requests merged in *upstream* projects."
        intro="The full list, pulled from GitHub. Team, hackathon and personal repositories are left out on purpose."
      />

      <div className="container-page tone-sun py-12">
        <h2 className="label">Pull requests worth reading</h2>
        <ul className="mt-6 grid gap-5 lg:grid-cols-2">
          {ossHighlights.map((item) => (
            <li
              key={item.href}
              className="card sk-hover flex flex-col p-5 sm:p-6"
            >
              <Sketch boil="hover" color="rgb(var(--fg) / 0.8)" />
              <p className="label !text-tone">{item.project}</p>
              <h3 className="mt-2.5 text-xl font-bold leading-snug">
                {item.title}
              </h3>
              <dl className="mt-4 flex-1 space-y-3 text-sm leading-6">
                <div>
                  <dt className="font-script text-xl font-semibold text-coral">
                    problem
                  </dt>
                  <dd className="mt-0.5 text-fg/90">{item.problem}</dd>
                </div>
                <div>
                  <dt className="font-script text-xl font-semibold text-mint">
                    {item.kind === 'feature' ? 'built' : 'fix'}
                  </dt>
                  <dd className="mt-0.5 text-fg/90">{item.fix}</dd>
                </div>
              </dl>
              <a
                href={item.href}
                className="link mt-4 inline-flex items-center gap-1 self-start font-hand text-sm"
              >
                {item.ref}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            </li>
          ))}
        </ul>

        <h2 className="label mt-16">All merged pull requests</h2>
        <div className="mt-6 space-y-12">
          {projects.map((project) => (
            <section key={project.key} aria-labelledby={`oss-${project.key}`}>
              <div className="rule-b flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pb-3">
                <Sketch shape="bottom" color="rgb(var(--tone) / 0.8)" />
                <h3
                  id={`oss-${project.key}`}
                  className="flex items-center gap-2.5 text-2xl font-bold"
                >
                  {project.name}
                  {project.cncf && <span className="chip">CNCF</span>}
                </h3>
              </div>
              <p className="mt-2 text-sm text-muted">{project.about}</p>
              <ul className="mt-3">
                {project.prs.map((pr) => (
                  <li key={pr.url}>
                    <a
                      href={pr.url}
                      className="group flex items-baseline gap-4 py-2"
                    >
                      <span className="w-14 shrink-0 font-mono text-xs text-muted">
                        #{pr.number}
                      </span>
                      <span className="min-w-0 flex-1 text-sm text-fg/90 decoration-tone decoration-wavy underline-offset-4 group-hover:text-tone group-hover:underline">
                        {pr.title}
                        {pr.backport && (
                          <span className="chip ml-2 align-middle">
                            backport
                          </span>
                        )}
                      </span>
                      <span className="hidden shrink-0 font-mono text-xs text-muted sm:block">
                        {formatDate(pr.mergedAt)}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
