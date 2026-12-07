import type { Flat, LineTone, SolidPaths, Tone } from "./iso-kit";

/* Server-safe drawing components from the anatomy kit, trimmed to what the site uses. */

const tenth = (value: number) => Math.round(value * 10) / 10;

interface SolidProps {
  paths: SolidPaths;
  tone?: Tone;
  crease?: Tone | "none";
  lit?: boolean;
  className?: string;
  inner?: React.ReactNode;
}

export function Solid({ paths, tone = "hi", crease = "faint", lit = false, className, inner }: SolidProps) {
  return (
    <g className={className ? `iso-solid ${className}` : "iso-solid"} data-lit={lit ? "" : undefined}>
      <path className="iso-fill" d={paths.fill} />
      {paths.shades.map((d, shade) => (
        <path key={shade} className="iso-shade" data-shade={shade} d={d || undefined} />
      ))}
      <path className="iso-top" d={paths.top} />
      {crease === "none" || !paths.crease ? null : <path className="iso-line iso-crease" data-tone={crease} d={paths.crease} />}
      {crease === "none" || !paths.bevel ? null : <path className="iso-line iso-bevel" data-tone={crease} d={paths.bevel} />}
      {inner}
      <path className="iso-line iso-edge" data-tone={tone} d={paths.outline} />
    </g>
  );
}

interface LineProps {
  d: string;
  tone?: LineTone;
  flow?: boolean;
  className?: string;
  free?: boolean;
}

export function Line({ d, tone = "lo", flow = false, className, free }: LineProps) {
  if (!d) return null;
  return (
    <path
      className={className ? `iso-line ${className}` : "iso-line"}
      data-tone={tone}
      data-flow={flow ? "" : undefined}
      data-free={free ? "" : undefined}
      d={d}
    />
  );
}

export function Dots({ points, size = 0.5, tone = "mid", pulse = false }: { points: Flat[]; size?: number; tone?: Tone; pulse?: boolean }) {
  return (
    <g className="iso-dots" data-tone={tone}>
      {points.map(([x, y], index) => (
        <circle key={index} cx={tenth(x)} cy={tenth(y)} r={size} data-pulse={pulse ? "" : undefined} />
      ))}
    </g>
  );
}
