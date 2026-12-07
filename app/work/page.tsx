import type { Metadata } from 'next';

import { PageHeader } from '@/components/page-header';
import { Sketch } from '@/components/sketch/sketch';
import { WorkCard } from '@/components/work-card';
import { caseStudies, moreProjects } from '@/content/projects';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Case studies: an Istio service mesh on Kubernetes, the OpenEverest plugin playground, a threat-modelling tool in Go, and a CI/CD pipeline to Amazon EKS.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        label="work"
        tone="coral"
        title="Things I built, and *why* they are built that way."
        intro="Each case study covers the problem, the architecture, the decisions and what I would tell someone doing it next."
      />

      <div className="container-page tone-coral py-12">
        <div className="grid gap-5 md:grid-cols-2">
          {caseStudies.map((study) => (
            <WorkCard key={study.slug} study={study} />
          ))}
        </div>

        <h2 className="label mt-16">Smaller projects</h2>
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {moreProjects.map((project) => (
            <li
              key={project.title}
              className="card sk-hover flex flex-col p-5 sm:p-6"
            >
              <Sketch boil="hover" color="rgb(var(--fg) / 0.8)" />
              <p className="label !text-tone">{project.meta}</p>
              <h3 className="mt-2.5 text-lg font-bold">{project.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted">
                {project.summary}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex gap-4">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="link font-hand text-sm"
                  >
                    {link.label}
                  </a>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
