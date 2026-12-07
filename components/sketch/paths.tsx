import type { SketchPath } from '@/lib/sketch';

/** Renders rough.js path data. Colours go through `style` so CSS variables work. */
export function SketchPaths({ paths }: { paths: SketchPath[] }) {
  return (
    <>
      {paths.map((path, index) => (
        <path
          key={index}
          d={path.d}
          pathLength={1}
          className={path.fill !== 'none' ? 'sk-fill' : undefined}
          style={
            {
              stroke: path.stroke,
              strokeWidth: path.strokeWidth,
              fill: path.fill,
              '--i': index,
            } as React.CSSProperties
          }
        />
      ))}
    </>
  );
}

/** A fixed-size drawing generated on the server. */
export function SketchSvg({
  paths,
  width,
  height,
  className,
  style,
}: {
  paths: SketchPath[];
  width: number;
  height: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      aria-hidden
      className={`sk-static ${className ?? ''}`}
      style={style}
    >
      <SketchPaths paths={paths} />
    </svg>
  );
}
