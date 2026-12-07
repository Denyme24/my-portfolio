import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

import { CaseStudyDiagram } from '@/components/diagrams';
import { PageHeader } from '@/components/page-header';
import { Sketch } from '@/components/sketch/sketch';
import { Blocks } from '@/components/rich-text';
import type { CaseStudy } from '@/content/projects';

type NavLink = { label: string; href: string };

const headingId = (heading: string) =>
  heading.toLowerCase().replace(/[^a-z0-9]+/g, '-');

/** Long-form layout for a case-study page. */
export function CaseStudyArticle({
  study,
  label,
  back,
  next,
}: {
  study: CaseStudy;
  label: string;
  back: NavLink;
  next?: NavLink;
}) {
  return (
    <article>
      <PageHeader
        label={label}
        title={study.title}
        intro={study.summary}
        tone="coral"
      >
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
          {study.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link inline-flex items-center gap-1 font-hand text-[0.95rem]"
            >
              {link.label}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          ))}
        </div>
      </PageHeader>

      <div className="container-page tone-coral py-10">
        <div className="card">
          <Sketch color="rgb(var(--fg) / 0.8)" />
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {study.facts.map((fact) => (
              <div key={fact.label} className="px-5 py-5">
                <dt className="label !text-tone">{fact.label}</dt>
                <dd className="mt-2 font-hand text-[0.95rem] font-semibold">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="mt-8">
          <CaseStudyDiagram diagram={study.diagram} />
          <figcaption className="mt-4 font-script text-xl text-muted">
            {study.diagramCaption}
          </figcaption>
        </figure>

        <div className="mt-14 grid gap-12 lg:grid-cols-[13rem_minmax(0,44rem)]">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="label">On this page</p>
            <ul className="mt-3 space-y-2 border-l border-dashed border-fg/30">
              {study.sections.map((section) => (
                <li key={section.heading}>
                  <a
                    href={`#${headingId(section.heading)}`}
                    className="-ml-px block border-l border-transparent pl-4 font-hand text-[0.9rem] text-muted transition-colors hover:border-tone hover:text-tone"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
            <p className="label mt-8">Stack</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {study.stack.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
            <p className="label mt-8">When</p>
            <p className="mt-2 font-mono text-xs text-fg/90">{study.period}</p>
          </aside>

          <div className="min-w-0">
            {study.sections.map((section, sectionIndex) => (
              <section
                key={section.heading}
                aria-labelledby={headingId(section.heading)}
                className={sectionIndex === 0 ? '' : 'mt-12'}
              >
                <h2
                  id={headingId(section.heading)}
                  className="text-2xl font-bold sm:text-[1.75rem]"
                >
                  {section.heading}
                </h2>
                <Blocks blocks={section.blocks} />
              </section>
            ))}
          </div>
        </div>

        <nav
          aria-label="More to read"
          className="mt-16 flex flex-wrap items-center justify-between gap-4"
        >
          <Link
            href={back.href}
            className="inline-flex items-center gap-1.5 font-script text-[1.35rem] font-semibold text-muted hover:text-fg"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            {back.label}
          </Link>
          {next && (
            <Link
              href={next.href}
              className="group inline-flex items-center gap-1.5 font-script text-[1.35rem] font-semibold text-tone"
            >
              {next.label}
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
