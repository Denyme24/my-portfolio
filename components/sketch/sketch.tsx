'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';

import { SketchPaths } from '@/components/sketch/paths';
import {
  framePaths,
  seedFrom,
  type FrameShape,
  type SketchOptions,
} from '@/lib/sketch';
import { cn } from '@/lib/utils';

type Props = SketchOptions & {
  shape?: FrameShape;
  /** Grow (or shrink, if negative) the drawing beyond its container. */
  pad?: number;
  /** Redraw with a slightly different hand a few times a second. */
  boil?: 'hover' | 'always';
  /** Draw the lines in when the container scrolls into view. */
  draw?: boolean;
  className?: string;
};

/**
 * A hand-drawn shape fitted to its parent element. Place it inside any
 * positioned element; it measures the parent and redraws when it resizes.
 */
export function Sketch({
  shape = 'rect',
  pad,
  boil,
  draw = true,
  className,
  seed,
  ...options
}: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const id = useId();
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [inView, setInView] = useState(false);
  const baseSeed = seed ?? seedFrom(id);
  const optionsKey = JSON.stringify(options);

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const measure = () => {
      const w = parent.offsetWidth;
      const h = parent.offsetHeight;
      setSize((prev) =>
        prev && prev.w === w && prev.h === h ? prev : { w, h },
      );
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(parent);
    const view = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          view.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    view.observe(parent);
    return () => {
      resize.disconnect();
      view.disconnect();
    };
  }, []);

  const variants = useMemo(() => {
    if (!size || size.w === 0 || size.h === 0) return [];
    const parsed = JSON.parse(optionsKey) as SketchOptions;
    return Array.from({ length: boil ? 3 : 1 }, (_, index) =>
      framePaths(shape, size.w, size.h, {
        ...parsed,
        pad,
        seed: baseSeed + index * 13,
      }),
    );
  }, [size, shape, pad, boil, baseSeed, optionsKey]);

  return (
    <svg
      ref={ref}
      aria-hidden
      data-ready={variants.length > 0 || undefined}
      className={cn(
        'sk-svg',
        draw && 'sk-draw',
        inView && 'is-in',
        boil && `sk-boil-${boil}`,
        className,
      )}
    >
      {variants.map((paths, index) => (
        <g key={index} className={`sk-v sk-v${index + 1}`}>
          <SketchPaths paths={paths} />
        </g>
      ))}
    </svg>
  );
}

const toneVar = {
  sun: '--sun',
  coral: '--coral',
  mint: '--mint',
  sky: '--sky',
  grape: '--grape',
  tone: '--tone',
} as const;

export type Tone = keyof typeof toneVar;
export const toneColor = (tone: Tone, alpha = 1) =>
  `rgb(var(${toneVar[tone]}) / ${alpha})`;

/** A word marked up by hand: underlined, circled or run over with a marker. */
export function Mark({
  children,
  type = 'underline',
  tone = 'tone',
  boil,
  className,
}: {
  children: React.ReactNode;
  type?: 'underline' | 'circle' | 'highlight';
  tone?: Tone;
  boil?: 'hover' | 'always';
  className?: string;
}) {
  return (
    <span className={cn('relative isolate inline-block', className)}>
      {type === 'circle' && (
        <Sketch
          shape="ellipse"
          pad={12}
          weight={2.2}
          color={toneColor(tone)}
          boil={boil}
          className="sk-slow"
        />
      )}
      {type === 'underline' && (
        <Sketch shape="underline" pad={2} color={toneColor(tone)} boil={boil} />
      )}
      {type === 'highlight' && (
        <Sketch
          shape="highlight"
          pad={4}
          color={toneColor(tone, 0.28)}
          className="-z-10"
        />
      )}
      {children}
    </span>
  );
}
