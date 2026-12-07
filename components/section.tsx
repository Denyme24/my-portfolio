import Link from 'next/link';

import { Emph } from '@/components/emph';
import { CircledNumber, HandArrow } from '@/components/sketch/doodles';
import type { Tone } from '@/components/sketch/sketch';
import { cn } from '@/lib/utils';

type SectionProps = {
  id: string;
  index: string;
  label: string;
  title: string;
  intro?: string;
  more?: { label: string; href: string };
  tone?: Exclude<Tone, 'tone'>;
  mark?: 'underline' | 'circle' | 'highlight';
  className?: string;
  children: React.ReactNode;
};

export function Section({
  id,
  index,
  label,
  title,
  intro,
  more,
  tone = 'sun',
  mark = 'underline',
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('container-page py-14 sm:py-20', `tone-${tone}`, className)}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-[46rem]">
          <p className="flex items-center gap-3">
            <CircledNumber value={index} />
            <span className="label !text-tone">{label}</span>
          </p>
          <h2
            id={`${id}-title`}
            className="mt-5 text-[1.75rem] font-bold leading-[1.2] sm:text-[2.35rem]"
          >
            <Emph text={title} mark={mark} />
          </h2>
          {intro && <p className="mt-4 leading-7 text-muted">{intro}</p>}
        </div>
        {more && (
          <Link
            href={more.href}
            className="group inline-flex items-center gap-2 font-script text-[1.35rem] font-semibold text-tone"
          >
            {more.label}
            <HandArrow className="transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>
      <div className="mt-9">{children}</div>
    </section>
  );
}
