'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';

const chalks = ['sun', 'coral', 'mint', 'sky', 'grape', 'fg'] as const;
type Chalk = (typeof chalks)[number];
type Stroke = { chalk: Chalk; points: [number, number][] };

const toPath = (points: [number, number][]) =>
  points.length === 1
    ? `M${points[0][0]} ${points[0][1]}l0.1 0`
    : points
        .map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x} ${y}`)
        .join('');

export function toggleDoodle() {
  window.dispatchEvent(new Event('doodle:toggle'));
}

/**
 * Lets a visitor draw on the page in chalk. The drawing lives in page
 * coordinates, so it scrolls with the content like marks on a real board.
 */
export function DoodleLayer() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const [chalk, setChalk] = useState<Chalk>('sun');
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [height, setHeight] = useState(0);
  const drawing = useRef(false);

  useEffect(() => {
    const onToggle = () => setActive((value) => !value);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(false);
    };
    window.addEventListener('doodle:toggle', onToggle);
    document.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('doodle:toggle', onToggle);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // A new page is a clean board.
  useEffect(() => {
    setStrokes([]);
    setActive(false);
  }, [pathname]);

  useEffect(() => {
    if (!active) return;
    const measure = () => setHeight(document.documentElement.scrollHeight);
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [active]);

  const point = (event: React.PointerEvent): [number, number] => [
    Math.round(event.pageX),
    Math.round(event.pageY),
  ];

  const onDown = useCallback(
    (event: React.PointerEvent<SVGSVGElement>) => {
      event.currentTarget.setPointerCapture(event.pointerId);
      drawing.current = true;
      setStrokes((all) => [...all, { chalk, points: [point(event)] }]);
    },
    [chalk],
  );

  const onMove = useCallback((event: React.PointerEvent) => {
    if (!drawing.current) return;
    const next = point(event);
    setStrokes((all) => {
      const last = all[all.length - 1];
      return [...all.slice(0, -1), { ...last, points: [...last.points, next] }];
    });
  }, []);

  const stop = useCallback(() => {
    drawing.current = false;
  }, []);

  if (!active && strokes.length === 0) return null;

  return (
    <>
      <svg
        aria-hidden
        className={cn(
          'no-print absolute left-0 top-0 z-30 w-full',
          active ? 'cursor-crosshair touch-none' : 'pointer-events-none',
        )}
        style={{ height: height || '100%' }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={stop}
        onPointerCancel={stop}
      >
        {strokes.map((stroke, index) => (
          <path
            key={index}
            d={toPath(stroke.points)}
            fill="none"
            strokeWidth={3.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.92}
            style={{ stroke: `rgb(var(--${stroke.chalk}))` }}
          />
        ))}
      </svg>

      {active && (
        <div
          role="toolbar"
          aria-label="Doodle tools"
          className="no-print fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 border-2 border-fg/70 bg-surface px-4 py-2.5 shadow-[5px_6px_0_rgb(0_0_0/0.5)] [border-radius:8px_14px_9px_16px]"
        >
          <span className="hidden font-script text-xl text-muted sm:inline">
            draw anywhere
          </span>
          {chalks.map((name) => (
            <button
              key={name}
              type="button"
              aria-label={`${name === 'fg' ? 'white' : name} chalk`}
              aria-pressed={chalk === name}
              onClick={() => setChalk(name)}
              className={cn(
                'wobble h-6 w-6 border-2 transition-transform',
                chalk === name
                  ? 'scale-125 border-fg'
                  : 'border-transparent hover:scale-110',
              )}
              style={{ background: `rgb(var(--${name}))` }}
            />
          ))}
          <button
            type="button"
            onClick={() => setStrokes([])}
            className="font-hand text-sm text-muted hover:text-fg"
          >
            wipe
          </button>
          <button
            type="button"
            onClick={() => setActive(false)}
            className="wobble border-[1.5px] border-sun px-3 py-0.5 font-hand text-sm text-sun"
          >
            done
          </button>
        </div>
      )}
    </>
  );
}
