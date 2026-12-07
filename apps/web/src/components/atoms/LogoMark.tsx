import { Solid } from "@/lib/iso/draw";
import { cylinder, depthOf, extrude, fitProjection, slabOf, type Plane, type Point3 } from "@/lib/iso/iso-kit";
import "@/lib/iso/iso.css";

/* The spec machine in miniature, from the same kit, camera and materials: a tomato body with its status window, a
   cream deck, the yellow hopper, a small gear and the red button. Drawn on a 64-unit square so it also makes the
   favicon and the apple icon (scripts/icons.mjs serialises this very SVG). */

const SIZE = 64;
const DECK = 17;

const P = fitProjection(
  [-11.5, 11.5].flatMap((x) => [-11.5, 11.5].flatMap((y) => [0, 25].map((z) => [x, y, z] as Point3))),
  SIZE,
  SIZE,
  { pad: 3, azimuth: 55, elevation: 32 },
);

function gearRing(cx: number, cy: number, teeth: number, r: number, depth: number, angle: number): Plane[] {
  const pitch = (Math.PI * 2) / teeth;
  const at = (radius: number, a: number): Plane => [cx + Math.cos(a) * radius, cy + Math.sin(a) * radius];
  return Array.from({ length: teeth }, (_, i) => angle + i * pitch).flatMap((a) => [
    at(r - depth, a - 0.3 * pitch),
    at(r + depth, a - 0.14 * pitch),
    at(r + depth, a + 0.14 * pitch),
    at(r - depth, a + 0.3 * pitch),
  ]);
}

const BODY = slabOf({ x: -11, y: -11, w: 22, d: 22, r: 2 }, 0, 15, P, 6, 0.6);
const WINDOW = slabOf({ x: -8, y: 11, w: 16, d: 0.6, r: 0.3 }, 6.5, 5, P, 2, 0);
const TOP = slabOf({ x: -11.5, y: -11.5, w: 23, d: 23, r: 2 }, 15, 2, P, 6, 0.3);

// What stands on the deck, painted far to near.
const ON_DECK = [
  { at: [-3.5, -4], paths: slabOf({ x: -9, y: -9, w: 11, d: 10, r: 1 }, DECK, 8, P, 4, 0.4), material: "m-sun" },
  {
    at: [5.5, -5],
    paths: extrude(gearRing(5.5, -5, 7, 4.2, 1, 0.3), DECK, 2, P, { convex: false, bevel: 0.2 }),
    material: "m-brass",
  },
  { at: [5.5, 5.5], paths: cylinder(5.5, 5.5, 3, DECK, 2.4, P, 24, 0.3), material: "m-tomato", lit: true },
].sort((a, b) => depthOf([a.at[0], a.at[1], DECK], P) - depthOf([b.at[0], b.at[1], DECK], P));

/** Size it with the wrapper: the kit's unlayered `.iso-svg { width: 100% }` beats a Tailwind size on the svg itself. */
export const LogoMark = ({ className }: { className?: string }) => (
  <span className={`block ${className ?? ""}`}>
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true" className="iso iso-svg">
      <Solid paths={BODY} className="mat m-tomato" />
      <Solid paths={WINDOW} className="mat m-ink" />
      <Solid paths={TOP} className="mat m-cream" />
      {ON_DECK.map((part) => (
        <Solid key={part.material} paths={part.paths} className={`mat ${part.material}`} lit={part.lit} />
      ))}
    </svg>
  </span>
);
