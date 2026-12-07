'use client';

import { useEffect, useId, useState } from 'react';
import { Lock, LockOpen } from 'lucide-react';

import { SketchNode } from '@/components/diagrams/flow';
import { SketchPaths } from '@/components/sketch/paths';
import { Sketch } from '@/components/sketch/sketch';
import { sketch } from '@/lib/sketch';
import { cn } from '@/lib/utils';

const STABLE_PATH =
  'M100 150 L256 150 C286 150 286 68 316 68 L446 68 C476 68 476 150 506 150 L655 150';
const CANARY_PATH =
  'M100 150 L256 150 C286 150 286 232 316 232 L446 232 C476 232 476 150 506 150 L655 150';

// Fixed order in which request dots switch to the canary as its weight grows.
const SWITCH_ORDER = [3, 7, 0, 5, 9, 1, 6, 2, 8, 4];

const boxes = [
  { x: 16, y: 122, w: 84, label: 'client', sub: 'curl' },
  { x: 140, y: 122, w: 116, label: 'gateway', sub: 'VirtualService' },
  { x: 316, y: 40, w: 130, label: 'frontend', sub: 'subset: stable' },
  {
    x: 316,
    y: 204,
    w: 130,
    label: 'frontend',
    sub: 'subset: canary',
    accent: true,
  },
  { x: 506, y: 122, w: 84, label: 'backend', sub: 'Go' },
  { x: 620, y: 122, w: 70, label: 'ml', sub: 'Flask' },
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return reduced;
}

type Props = {
  /** When false, renders the diagram only: no controls and no YAML panel. */
  interactive?: boolean;
  className?: string;
};

/**
 * Canary routing in the 3RVision mesh. The weight slider, the x-canary header
 * and the mTLS mode mirror the VirtualService and PeerAuthentication resources
 * in the repository.
 */
export function MeshCanary({ interactive = true, className }: Props) {
  const sliderId = useId();
  const reducedMotion = usePrefersReducedMotion();
  const [weight, setWeight] = useState(10);
  const [header, setHeader] = useState(false);
  const [mtls, setMtls] = useState(true);

  const canaryShare = header ? 100 : weight;
  const canaryDots = Math.round(canaryShare / 10);

  const diagram = (
    <svg
      viewBox="0 0 706 272"
      role="img"
      aria-label={`Request flow through the mesh. ${canaryShare}% of requests reach the canary frontend, ${100 - canaryShare}% reach stable. Mutual TLS is ${mtls ? 'strict' : 'off'}.`}
      className="sk-static h-auto w-full"
    >
      <g className={mtls ? 'text-muted' : 'text-warn'}>
        <SketchPaths
          paths={[STABLE_PATH, CANARY_PATH].flatMap((d, index) =>
            sketch.path(d, {
              seed: 40 + index,
              weight: 1.4,
              roughness: 0.45,
              single: true,
              dash: mtls ? undefined : [5, 5],
            }),
          )}
        />
      </g>

      {!reducedMotion &&
        SWITCH_ORDER.map((rank, index) => {
          const toCanary = rank < canaryDots;
          return (
            <circle
              key={`${index}-${toCanary}`}
              r={3.5}
              className={toCanary ? 'fill-sun' : 'fill-fg'}
            >
              <animateMotion
                dur="4s"
                begin={`${-index * 0.4}s`}
                repeatCount="indefinite"
                path={toCanary ? CANARY_PATH : STABLE_PATH}
              />
            </circle>
          );
        })}

      {boxes.map((box) => (
        <SketchNode key={`${box.label}-${box.sub}`} {...box} h={56} />
      ))}

      <text
        x={262}
        y={98}
        textAnchor="end"
        className="fill-fg font-hand text-[15px] font-bold"
      >
        {100 - canaryShare}%
      </text>
      <text
        x={262}
        y={210}
        textAnchor="end"
        className="fill-sun font-hand text-[15px] font-bold"
      >
        {canaryShare}%
      </text>
      <text
        x={598}
        y={208}
        textAnchor="middle"
        className={cn(
          'font-script text-[17px] font-semibold',
          mtls ? 'fill-ok' : 'fill-warn',
        )}
      >
        {mtls ? 'mTLS strict' : 'plain HTTP'}
      </text>
    </svg>
  );

  if (!interactive) {
    return <div className={cn('w-full', className)}>{diagram}</div>;
  }

  const yaml = header
    ? `# request carries x-canary: true
- match:
    - headers:
        x-canary:
          exact: "true"
  route:
    - destination:
        host: frontend-service
        subset: canary
      weight: 100`
    : `# no header: split by weight
- route:
    - destination:
        host: frontend-service
        subset: stable
      weight: ${100 - weight}
    - destination:
        host: frontend-service
        subset: canary
      weight: ${weight}`;

  return (
    <div className={cn('card', className)}>
      <Sketch color="rgb(var(--fg) / 0.8)" />
      <div className="grid lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="overflow-x-auto p-4 sm:p-6">
          <div className="min-w-[44rem]">{diagram}</div>
        </div>
        <div className="border-t border-dashed border-fg/25 p-4 lg:border-l lg:border-t-0">
          <p className="label">VirtualService</p>
          <pre
            aria-live="polite"
            className="mt-3 overflow-x-auto font-mono text-xs leading-5 text-fg/90"
          >
            {yaml}
          </pre>
          <p className="label mt-5">PeerAuthentication</p>
          <pre className="mt-3 font-mono text-xs leading-5 text-fg/90">
            {`mtls:\n  mode: ${mtls ? 'STRICT' : 'DISABLE'}`}
          </pre>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-dashed border-fg/25 p-4 sm:px-6">
        <label
          htmlFor={sliderId}
          className="flex flex-1 items-center gap-3 font-hand text-sm text-muted"
        >
          <span className="whitespace-nowrap">canary weight</span>
          <input
            id={sliderId}
            type="range"
            min={0}
            max={100}
            step={10}
            value={weight}
            disabled={header}
            onChange={(event) => setWeight(Number(event.target.value))}
            className="h-1 min-w-[8rem] flex-1 cursor-pointer accent-[rgb(var(--accent))] disabled:cursor-not-allowed disabled:opacity-40"
          />
          <span className="w-10 text-right text-fg">{weight}%</span>
        </label>

        <button
          type="button"
          aria-pressed={header}
          onClick={() => setHeader((value) => !value)}
          className={cn(
            'wobble border-[1.5px] px-3.5 py-1.5 font-hand text-sm transition-colors',
            header
              ? 'border-sun bg-sun/10 text-sun'
              : 'border-fg/40 text-muted hover:text-fg',
          )}
        >
          x-canary: true
        </button>

        <button
          type="button"
          aria-pressed={mtls}
          onClick={() => setMtls((value) => !value)}
          className={cn(
            'wobble-2 inline-flex items-center gap-2 border-[1.5px] px-3.5 py-1.5 font-hand text-sm transition-colors',
            mtls
              ? 'border-ok/60 bg-ok/10 text-ok'
              : 'border-warn/60 bg-warn/10 text-warn',
          )}
        >
          {mtls ? (
            <Lock className="h-3.5 w-3.5" aria-hidden />
          ) : (
            <LockOpen className="h-3.5 w-3.5" aria-hidden />
          )}
          strict mTLS
        </button>
      </div>
    </div>
  );
}
