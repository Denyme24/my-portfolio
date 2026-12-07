import Image from 'next/image';
import Link from 'next/link';

import { SketchSvg } from '@/components/sketch/paths';
import { Sketch } from '@/components/sketch/sketch';
import type { Experience } from '@/content/experience';
import { seedFrom, sketch } from '@/lib/sketch';
import { cn } from '@/lib/utils';

function isInternal(href: string) {
  return href.startsWith('/');
}

/** A timeline: one drawn rail, a ringed dot for every job. */
export function ExperienceList({ items }: { items: Experience[] }) {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute bottom-2 left-[9px] top-3 w-[2px] md:left-[13.5rem]"
      >
        <Sketch shape="left" color="rgb(var(--fg) / 0.45)" weight={1.6} />
      </div>
      <ol>
        {items.map((item) => (
          <li
            key={`${item.company}-${item.period}`}
            className="relative grid gap-x-16 gap-y-2 pb-12 pl-10 last:pb-2 md:grid-cols-[11.5rem_minmax(0,1fr)] md:pl-0"
          >
            <SketchSvg
              paths={sketch.ellipse(10, 10, 15, 15, {
                seed: seedFrom(item.company),
                weight: 1.7,
                roughness: 0.8,
                fill: 'rgb(var(--tone))',
                fillStyle: 'solid',
              })}
              width={20}
              height={20}
              className="absolute left-0 top-1 bg-bg text-tone md:left-[calc(13.5rem-9px)]"
            />
            <div className="md:pt-1 md:text-right">
              <p className="font-script text-[1.35rem] font-semibold leading-tight text-tone">
                {item.period}
              </p>
              <p className="mt-0.5 font-hand text-[0.8rem] text-muted">
                {item.location}
              </p>
            </div>
            <div>
              <div className="flex items-start gap-3.5">
                {item.logo && (
                  <span
                    className={cn(
                      'mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden [border-radius:9px_11px_8px_12px]',
                      item.logo.tile && 'bg-white p-1',
                    )}
                  >
                    <Image
                      src={item.logo.src}
                      alt=""
                      width={88}
                      height={88}
                      sizes="44px"
                      className="h-full w-full object-contain"
                    />
                  </span>
                )}
                <div>
                  <h3 className="text-[1.35rem] font-bold leading-snug">
                    {item.company}
                  </h3>
                  <p className="mt-0.5 font-hand text-[0.95rem] text-tone">
                    {item.role}
                  </p>
                </div>
              </div>
              {item.summary && (
                <p className="mt-3 text-sm leading-6 text-muted">
                  {item.summary}
                </p>
              )}
              <ul className="prose-cs mt-1">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="!text-[0.95rem]">
                    {bullet}
                  </li>
                ))}
              </ul>
              {item.quote && (
                <figure className="tone-mint relative mt-5 px-5 py-4 [transform:rotate(-0.4deg)]">
                  <Sketch color="rgb(var(--tone))" weight={1.5} />
                  <blockquote className="font-hand text-[1rem] leading-7 text-fg/90">
                    “{item.quote.text}”
                  </blockquote>
                  <figcaption className="mt-3 font-script text-lg text-muted">
                    —{' '}
                    {item.quote.href ? (
                      <a href={item.quote.href} className="link text-tone">
                        {item.quote.by}
                      </a>
                    ) : (
                      <span className="text-tone">{item.quote.by}</span>
                    )}
                    , {item.quote.role}
                  </figcaption>
                </figure>
              )}
              {(item.stack || item.links) && (
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                  {item.stack && (
                    <ul className="flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <li key={tech} className="chip">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                  {item.links?.map((link) =>
                    isInternal(link.href) ? (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="link font-hand text-sm"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        key={link.href}
                        href={link.href}
                        className="link font-hand text-sm"
                      >
                        {link.label}
                      </a>
                    ),
                  )}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
