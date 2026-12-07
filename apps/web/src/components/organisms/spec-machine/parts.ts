import { STEPS } from "@/content/breakdown";
import { iso, type Point3 } from "@/lib/iso/iso-kit";

import { BELT, BELT_Z, BODY, BUTTON, DECK_TOP, FRONT, GEARS, HEIGHT, HOPPER, HOPPER_Z, MONITOR, MONITOR_Z, P, PUSH_X, SIDE, TRAY_D, TRAY_WALL, TRAY_Y, WIDTH } from "./view";

interface Part {
  title: string;
  body: string;
  /** Where the callout points, as a percentage of the drawing: [left, top]. */
  at: [number, number];
}

// Rounded so the server's and the browser's floating point agree on hydration.
const anchor = (point: Point3): [number, number] => {
  const [x, y] = iso(point, P);
  return [Math.round((x / WIDTH) * 1000) / 10, Math.round((y / HEIGHT) * 1000) / 10];
};

const step = (i: number, at: Point3): Part => ({
  title: STEPS[i].title,
  body: STEPS[i].body,
  at: anchor(at),
});

/** Every part that answers hover, focus or a tap: the five breakdown steps, plus what the rest of the machine does. */
export const PARTS = {
  hopper: step(0, [HOPPER.x + HOPPER.w / 2, HOPPER.y + HOPPER.d / 2, HOPPER_Z[1]]),
  gears: step(1, [GEARS[0].cx, GEARS[0].cy, DECK_TOP + 4]),
  panel: { title: "Status panel", body: "A lamp lights as each kind of spec lands in its tray.", at: anchor([BODY.x + BODY.w / 2, FRONT, 82]) },
  sheet: { title: "PRD", body: "One per epic, with its data model.", at: anchor([SIDE, -12, 72]) },
  belt: { title: "Sorter", body: "Each spec goes to its tray.", at: anchor([BELT.x + BELT.w / 2, BELT.y + BELT.d / 2, BELT_Z[1]]) },
  "tray-0": step(2, [PUSH_X[0], TRAY_Y + TRAY_D / 2, TRAY_WALL]),
  "tray-1": step(3, [PUSH_X[1], TRAY_Y + TRAY_D / 2, TRAY_WALL]),
  "tray-2": step(4, [PUSH_X[2], TRAY_Y + TRAY_D / 2, TRAY_WALL]),
  monitor: {
    title: "Prototype",
    body: "I build the risky flows in the frontend while the backend is built.",
    at: anchor([MONITOR.x + MONITOR.w / 2, MONITOR.y, MONITOR_Z[1]]),
  },
} satisfies Record<string, Part>;

export type PartKey = keyof typeof PARTS;

/** The red button's cap, for the "press me" whisper. */
export const BUTTON_AT = anchor([BUTTON[0], BUTTON[1], DECK_TOP + 9]);

/** The accessible name of a part: everything its callout shows. */
export const labelOf = (key: PartKey) => {
  const p: Part = PARTS[key];
  return `${p.title}. ${p.body}`;
};
