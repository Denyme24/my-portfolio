import Link from 'next/link';

import { DiagramThumbnail } from '@/components/diagrams';
import { HandArrow } from '@/components/sketch/doodles';
import { Sketch } from '@/components/sketch/sketch';
import type { CaseStudy } from '@/content/projects';

export function WorkCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/work/${study.slug}`}
      className="card card-hover sk-hover group flex flex-col"
    >
      <Sketch boil="hover" color="rgb(var(--fg) / 0.8)" />
      <div
        aria-hidden
        className="flex aspect-[16/8] items-center p-5 pb-0 sm:p-6 sm:pb-0"
      >
        <DiagramThumbnail diagram={study.diagram} />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="label !text-tone">{study.kicker}</p>
        <h3 className="mt-2.5 flex items-start justify-between gap-3 text-xl font-bold">
          {study.title}
          <HandArrow className="mt-1.5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-tone" />
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted">{study.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {study.stack.slice(0, 5).map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
