import { SketchSvg } from '@/components/sketch/paths';
import { arrowHead, seedFrom, sketch } from '@/lib/sketch';
import { cn } from '@/lib/utils';

/** Small arrow for "more" links, drawn rather than typeset. */
export function HandArrow({
  className,
  seed = 3,
}: {
  className?: string;
  seed?: number;
}) {
  const paths = [
    ...sketch.curve(
      [
        [2, 9],
        [10, 6.5],
        [18, 9.5],
        [27, 7.5],
      ],
      { seed, weight: 1.7, roughness: 0.7, single: true },
    ),
    ...arrowHead(28, 7.5, -0.08, { seed: seed + 5, weight: 1.7 }, 7),
  ];
  return (
    <SketchSvg
      paths={paths}
      width={31}
      height={16}
      className={cn('inline-block shrink-0', className)}
    />
  );
}

/** A section number with a ring drawn round it. */
export function CircledNumber({ value }: { value: string }) {
  return (
    <span className="relative inline-flex h-10 w-12 shrink-0 items-center justify-center font-hand text-[0.95rem] font-bold text-tone">
      <SketchSvg
        paths={sketch.ellipse(24, 20, 42, 31, {
          seed: seedFrom(`ring-${value}`),
          weight: 1.6,
          roughness: 1.1,
        })}
        width={48}
        height={40}
        className="sk-scroll absolute inset-0"
      />
      {value}
    </span>
  );
}

/** A five-point scribbled star. */
export function Star({
  className,
  seed = 4,
}: {
  className?: string;
  seed?: number;
}) {
  const paths = sketch.path(
    'M14 2 L17.5 11 L27 11.5 L19.5 17.5 L22 27 L14 21.5 L6 27 L8.5 17.5 L1 11.5 L10.5 11 Z',
    {
      seed,
      weight: 1.5,
      roughness: 0.9,
    },
  );
  return (
    <SketchSvg paths={paths} width={28} height={28} className={className} />
  );
}

/** A loose squiggle, the kind drawn while thinking. */
export function Squiggle({
  className,
  seed = 6,
}: {
  className?: string;
  seed?: number;
}) {
  const paths = sketch.curve(
    [
      [2, 10],
      [10, 3],
      [18, 16],
      [27, 6],
      [36, 16],
      [45, 5],
      [54, 14],
      [62, 8],
    ],
    { seed, weight: 1.7, roughness: 0.6, single: true },
  );
  return (
    <SketchSvg paths={paths} width={64} height={20} className={className} />
  );
}
