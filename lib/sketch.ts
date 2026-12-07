import rough from 'roughjs';
import type { Options } from 'roughjs/bin/core';

/**
 * Hand-drawn geometry. Everything on the site that looks sketched comes from
 * here: rough.js turns a shape into SVG path data, on the server for fixed-size
 * drawings and in the browser for frames that follow their container.
 */
const generator = rough.generator();

export type SketchPath = {
  d: string;
  stroke: string;
  strokeWidth: number;
  fill: string;
};

export type SketchOptions = {
  seed?: number;
  color?: string;
  weight?: number;
  roughness?: number;
  bowing?: number;
  fill?: string;
  fillStyle?: 'hachure' | 'solid' | 'cross-hatch' | 'zigzag';
  hachureGap?: number;
  hachureAngle?: number;
  fillWeight?: number;
  single?: boolean;
  dash?: number[];
};

function toRough(o: SketchOptions): Options {
  return {
    seed: o.seed ?? 1,
    stroke: o.color ?? 'currentColor',
    strokeWidth: o.weight ?? 1.5,
    roughness: o.roughness ?? 1.25,
    bowing: o.bowing ?? 1.1,
    fill: o.fill,
    fillStyle: o.fillStyle ?? 'hachure',
    hachureGap: o.hachureGap ?? 7,
    hachureAngle: o.hachureAngle ?? -41,
    fillWeight: o.fillWeight ?? 1,
    disableMultiStroke: o.single,
    strokeLineDash: o.dash,
    fixedDecimalPlaceDigits: 1,
  };
}

type Drawable = Parameters<typeof generator.toPaths>[0];
const paths = (drawable: Drawable) =>
  generator.toPaths(drawable) as SketchPath[];

export const sketch = {
  rect: (x: number, y: number, w: number, h: number, o: SketchOptions = {}) =>
    paths(generator.rectangle(x, y, w, h, toRough(o))),
  line: (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    o: SketchOptions = {},
  ) => paths(generator.line(x1, y1, x2, y2, toRough(o))),
  ellipse: (
    cx: number,
    cy: number,
    w: number,
    h: number,
    o: SketchOptions = {},
  ) => paths(generator.ellipse(cx, cy, w, h, toRough(o))),
  path: (d: string, o: SketchOptions = {}) =>
    paths(generator.path(d, toRough(o))),
  curve: (points: [number, number][], o: SketchOptions = {}) =>
    paths(generator.curve(points, toRough(o))),
};

/** Stable number from a string, so a drawing looks the same on every render. */
export function seedFrom(text: string) {
  let hash = 7;
  for (let index = 0; index < text.length; index++) {
    hash = (hash * 31 + text.charCodeAt(index)) % 2147483647;
  }
  return hash || 1;
}

export type FrameShape =
  | 'rect'
  | 'ellipse'
  | 'underline'
  | 'highlight'
  | 'top'
  | 'bottom'
  | 'left';

/** A shape fitted to a w × h box, used by the measuring <Sketch> component. */
export function framePaths(
  shape: FrameShape,
  w: number,
  h: number,
  o: SketchOptions & { pad?: number } = {},
): SketchPath[] {
  const pad = o.pad ?? 0;
  switch (shape) {
    case 'rect':
      return sketch.rect(1 - pad, 1 - pad, w - 2 + pad * 2, h - 2 + pad * 2, o);
    case 'ellipse':
      return sketch.ellipse(w / 2, h / 2, w + pad * 2, h + pad * 2, {
        roughness: 0.9,
        ...o,
      });
    case 'underline':
      return sketch.line(-pad, h * 0.94, w + pad, h * 0.94 + 1, {
        weight: 2.4,
        bowing: 2.4,
        ...o,
      });
    case 'highlight':
      return sketch.line(h * 0.3 - pad, h * 0.56, w - h * 0.3 + pad, h * 0.56, {
        roughness: 0.7,
        ...o,
        weight: h * 0.74,
        single: true,
      });
    case 'top':
      return sketch.line(0, 1, w, 1, { bowing: 0.6, single: true, ...o });
    case 'bottom':
      return sketch.line(0, h - 1, w, h - 1, {
        bowing: 0.6,
        single: true,
        ...o,
      });
    case 'left':
      return sketch.line(1, 0, 1, h, { bowing: 0.6, ...o });
  }
}

/** Tally marks for a count: four strokes and a slash for every five. */
export function tallyPaths(count: number, seed: number) {
  const height = 22;
  const step = 6;
  const groupGap = 12;
  const out: SketchPath[] = [];
  let x = 3;
  let drawn = 0;
  let stroke = 0;
  while (drawn < count) {
    const inGroup = Math.min(5, count - drawn);
    const startX = x;
    for (let index = 0; index < Math.min(inGroup, 4); index++) {
      out.push(
        ...sketch.line(x, 3, x + 0.6, height, {
          seed: seed + stroke++,
          weight: 1.6,
          roughness: 0.9,
          single: true,
        }),
      );
      x += step;
    }
    if (inGroup === 5) {
      out.push(
        ...sketch.line(startX - 3, height - 4, x - step + 4, 6, {
          seed: seed + stroke++,
          weight: 1.6,
          roughness: 0.9,
          single: true,
        }),
      );
    }
    x += groupGap - step;
    drawn += inGroup;
  }
  return {
    paths: out,
    width: Math.max(x - groupGap + step + 3, 10),
    height: height + 3,
  };
}

/** Two short strokes that make an arrowhead at (x, y) pointing along `angle`. */
export function arrowHead(
  x: number,
  y: number,
  angle: number,
  o: SketchOptions = {},
  size = 10,
) {
  const spread = 0.45;
  const wing = (direction: number): [number, number] => [
    x - size * Math.cos(angle + direction * spread),
    y - size * Math.sin(angle + direction * spread),
  ];
  const [ax, ay] = wing(1);
  const [bx, by] = wing(-1);
  return [
    ...sketch.line(ax, ay, x, y, { roughness: 0.6, single: true, ...o }),
    ...sketch.line(bx, by, x, y, {
      roughness: 0.6,
      single: true,
      ...o,
      seed: (o.seed ?? 1) + 1,
    }),
  ];
}
