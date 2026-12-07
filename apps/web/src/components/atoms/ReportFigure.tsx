import { Solid } from "@/lib/iso/draw";
import { cylinder, fitProjection, slabOf, type Point3 } from "@/lib/iso/iso-kit";
import "@/lib/iso/iso.css";

/* A thumbnail for a project that can show no screens: a stack of PDF reports and a rubber stamp beside it,
   drawn with the anatomy kit in the site palette. Nothing in it points at the client or its field. Drawn back to front. */
const W = 320;
const H = 240;
const P = fitProjection(
  [[-32, -34, 0], [36, -34, 0], [-32, 32, 0], [36, 32, 0], [20, -18, 30]] as Point3[],
  W,
  H,
  { pad: 16, azimuth: 55, elevation: 32 },
);

const STAMP_BASE = slabOf({ x: 10, y: -28, w: 20, d: 16, r: 2 }, 0, 5, P, 4, 0.4);
const STAMP_NECK = cylinder(20, -20, 3, 5, 12, P, 24);
const STAMP_KNOB = cylinder(20, -20, 6.5, 17, 9, P, 32, 1.2);
const STACK = slabOf({ x: -30, y: -8, w: 38, d: 36, r: 2 }, 0, 7, P, 4, 0.4);
const SHEET = slabOf({ x: -29, y: -7, w: 36, d: 34, r: 1.6 }, 7, 0.8, P, 4);
const BADGE = slabOf({ x: -25, y: -3, w: 12, d: 7, r: 1 }, 7.8, 0.8, P, 4);
const MARK = cylinder(24, 18, 7, 0, 0.6, P, 32);

export const ReportFigure = () => (
  <svg className="iso iso-svg size-full" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
    <g className="mat m-ink">
      <Solid paths={STAMP_BASE} tone="hi" />
    </g>
    <g className="mat m-cream">
      <Solid paths={STAMP_NECK} tone="hi" />
    </g>
    <g className="mat m-tomato">
      <Solid paths={STAMP_KNOB} tone="hi" />
    </g>
    <g className="mat m-cream">
      <Solid paths={STACK} tone="hi" />
    </g>
    <g className="mat m-paper">
      <Solid paths={SHEET} tone="mid" />
    </g>
    <g className="mat m-violet">
      <Solid paths={BADGE} tone="hi" />
    </g>
    <g className="mat m-rose">
      <Solid paths={MARK} tone="mid" />
    </g>
  </svg>
);
