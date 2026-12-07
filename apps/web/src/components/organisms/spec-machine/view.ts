import { STEPS } from "@/content/breakdown";
import { boxCorners, extrude, fitProjection, type Plan, type Plane, type Point3 } from "@/lib/iso/iso-kit";

/* The spec machine's world: units are arbitrary, x runs along the conveyor, y toward the viewer, z up.
   The base top is z = 0. Everything that moves reads its numbers from here. */

const count = (unit: string) => STEPS.find((step) => step.unit === unit)?.count ?? 0;

/** The three outputs, in belt order. Each stack is as tall as its count: STACK_UNIT per item, true to scale. */
export const OUTPUTS = [
  { key: "epics", label: "epics", count: count("epics"), material: "m-violet" },
  { key: "stories", label: "stories", count: count("user stories"), material: "m-sun" },
  { key: "tasks", label: "tasks", count: count("tasks"), material: "m-teal" },
] as const;
export const STACK_UNIT = 0.08;

export const WIDTH = 640;
export const HEIGHT = 470;

export const BASE: Plan = { x: -190, y: -78, w: 380, d: 150, r: 10 };

export const BODY: Plan = { x: -160, y: -50, w: 110, d: 84, r: 6 };
export const SKIRT_TOP = 8;
export const BODY_TOP = 92;
export const DECK_TOP = 95;
export const FRONT = BODY.y + BODY.d; // the +y face of the body
export const SIDE = BODY.x + BODY.w; // the +x face of the body

export const WINDOW_Z: [number, number] = [52, 68];
export const WINDOW_X = [-146, -119, -92];
export const WINDOW_W = 24;
export const PANEL_FACE = FRONT + 3;

export const HOPPER: Plan = { x: -152, y: -44, w: 52, d: 46, r: 3 };
export const HOPPER_Z: [number, number] = [104, 138];

export const BUTTON: Plane = [-70, 16];

/** Two meshing gears on the deck: the interview. PITCH units of radius per tooth, so the radii follow the counts. */
const PITCH = 0.8;
export const GEARS = [
  { cx: -81, cy: -30, teeth: 20 },
  { cx: -81 + PITCH * (20 + 12) * 0.6, cy: -30 + PITCH * (20 + 12) * 0.8, teeth: 12 },
].map((gear) => ({ ...gear, r: gear.teeth * PITCH }));
export const GEAR_Z = DECK_TOP;
export const GEAR_H = 3.5;

export const BELT: Plan = { x: -48, y: -6, w: 150, d: 26, r: 5 };
export const BELT_Z: [number, number] = [24, 30];
export const RIB_GAP = 8;

/** Pushers behind the belt, one per tray; the paddle sweeps a card across the belt and over the tray. */
export const PUSH_X = [4, 40, 76];
export const PADDLE_Y = -5;
export const PUSH = 33;
export const CARD = { w: 16, d: 12, h: 1.2 };
export const CARD_Y = -2;

export const TRAY_Y = 22;
export const TRAY_D = 26;
export const TRAY_W = 30;
export const TRAY_WALL = 12;

export const MONITOR: Plan = { x: 120, y: -30, w: 58, d: 8, r: 2 };
export const MONITOR_Z: [number, number] = [34, 76];

export const CUP: Plane = [-84, 54];
export const PLANT: Plane = [-170, 50];

export const P = fitProjection(
  [...boxCorners(BASE, -19, 0), [HOPPER.x, HOPPER.y, HOPPER_Z[1] + 8] as Point3, [PLANT[0], PLANT[1], 44] as Point3],
  WIDTH,
  HEIGHT,
  { pad: 22, azimuth: 55, elevation: 32 },
);

/** A spur gear's floor outline, turned by `angle` radians. */
export function gearRing(cx: number, cy: number, teeth: number, angle: number): Plane[] {
  const r = teeth * PITCH;
  const pitch = (Math.PI * 2) / teeth;
  const at = (radius: number, a: number): Plane => [cx + Math.cos(a) * radius, cy + Math.sin(a) * radius];
  const ring: Plane[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = angle + i * pitch;
    ring.push(at(r - 1.1, a - 0.26 * pitch), at(r + 1.1, a - 0.12 * pitch), at(r + 1.1, a + 0.12 * pitch), at(r - 1.1, a + 0.26 * pitch));
  }
  return ring;
}

export const gearPaths = (gear: (typeof GEARS)[number], angle: number) =>
  extrude(gearRing(gear.cx, gear.cy, gear.teeth, angle), GEAR_Z, GEAR_H, P, { convex: false, bevel: 0.4 });

/** The small gear turns the other way, faster by the tooth ratio, offset half a tooth so the teeth mesh. */
export const gearAngles = (turn: number): [number, number] => [turn, -turn * (GEARS[0].teeth / GEARS[1].teeth) + Math.PI / GEARS[1].teeth + 0.93];
