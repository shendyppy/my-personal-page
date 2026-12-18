import {
  corners,
  cylinder,
  depthOf,
  insetPlan,
  iso,
  knurl,
  lineOnTop,
  onTop,
  pathOf,
  planOutline,
  pointsAt,
  ring,
  segment,
  sideArc,
  sideMatrix,
  sideSeam,
  slabOf,
  topTicks,
  type Plan,
  type Plane,
} from "@/lib/iso/iso-kit";

import {
  BASE,
  BELT,
  BELT_Z,
  BODY,
  BODY_TOP,
  BUTTON,
  CARD,
  CARD_Y,
  CUP,
  DECK_TOP,
  FRONT,
  GEAR_H,
  GEAR_Z,
  GEARS,
  HOPPER,
  HOPPER_Z,
  MONITOR,
  MONITOR_Z,
  OUTPUTS,
  P,
  PADDLE_Y,
  PANEL_FACE,
  PLANT,
  PUSH,
  PUSH_X,
  RIB_GAP,
  SIDE,
  SKIRT_TOP,
  STACK_UNIT,
  TRAY_D,
  TRAY_W,
  TRAY_WALL,
  TRAY_Y,
  WINDOW_W,
  WINDOW_X,
  WINDOW_Z,
} from "./view";

/* Every static path of the spec machine, computed once on the server. */

const byDepth = (points: Plane[]) => [...points].sort((a, b) => depthOf([a[0], a[1], 0], P) - depthOf([b[0], b[1], 0], P));
const plan = (x: number, y: number, w: number, d: number, r = 1): Plan => ({ x, y, w, d, r });

/* ---------- Base: a wooden plinth on four feet, a groove, corner screws, a three-week ruler ---------- */

const RULER = plan(-30, BASE.y + BASE.d - 12, 210, 7, 1);
const rulerTicks = topTicks(RULER.x + 3, RULER.x + RULER.w - 3, (RULER.w - 6) / 21, 7, RULER.y + 0.6, 0.6, [2, 4], P);

export const BASE_ART = {
  halo: slabOf(insetPlan(BASE, -4), -19, 19, P).fill,
  feet: byDepth(corners(BASE, 24)).map(([x, y]) => [cylinder(x, y, 8, -19, 1.8, P, 18), cylinder(x, y, 6, -17.2, 5.2, P, 18)]),
  slab: slabOf(BASE, -12, 12, P, 8, 1.4),
  seam: sideSeam(BASE, -4, P, 8),
  groove: planOutline(insetPlan(BASE, 5), 0, P),
  screwRings: corners(BASE, 11).map(([x, y]) => ring(x, y, 2.2, 0, P, 16)).join(""),
  screws: pointsAt(corners(BASE, 11).map(([x, y]) => [x, y, 0]), P),
  ruler: slabOf(RULER, 0, 0.6, P, 3),
  rulerMinor: rulerTicks.minor,
  rulerMajor: rulerTicks.major,
};

/* ---------- Body: an ink skirt, the tomato case with trim seams, the deck plate ---------- */

const PANEL = plan(-152, FRONT, 94, 3, 1.2);
const NAME = plan(-146, PANEL_FACE, 44, 1, 0.6);
const WINDOW_FRAME = plan(SIDE, -34, 2.4, 44, 1);

export const BODY_ART = {
  halo: slabOf(insetPlan(BODY, -3), 0, 8, P).fill,
  skirt: slabOf(insetPlan(BODY, 4), 0, SKIRT_TOP, P, 6),
  case: slabOf(BODY, SKIRT_TOP, BODY_TOP - SKIRT_TOP, P, 6, 1.2),
  trim: [sideSeam(BODY, 22, P, 6), sideSeam(BODY, 84, P, 6)].join(""),
  deck: slabOf(insetPlan(BODY, 3), BODY_TOP, DECK_TOP - BODY_TOP, P, 6, 0.8),
  deckScrews: pointsAt(corners(insetPlan(BODY, 3), 5).map(([x, y]) => [x, y, DECK_TOP]), P),
  panel: slabOf(PANEL, 30, 52, P, 3, 0.6),
  panelScrews: pointsAt(
    [
      [PANEL.x + 3, PANEL_FACE, 79],
      [PANEL.x + PANEL.w - 3, PANEL_FACE, 79],
      [PANEL.x + 3, PANEL_FACE, 33],
      [PANEL.x + PANEL.w - 3, PANEL_FACE, 33],
    ],
    P,
  ),
  windows: WINDOW_X.map((x) => slabOf(plan(x, PANEL_FACE, WINDOW_W, 1.6, 0.8), WINDOW_Z[0], WINDOW_Z[1] - WINDOW_Z[0], P, 3, 0.4)),
  /** The split of each split-flap window, edge to edge across its face. */
  flaps: WINDOW_X.map((x) => segment([x + 0.6, PANEL_FACE + 1.6, 60], [x + WINDOW_W - 0.6, PANEL_FACE + 1.6, 60], P)).join(""),
  lamps: WINDOW_X.map((x) => iso([x + WINDOW_W / 2, PANEL_FACE, 73.5], P)),
  name: slabOf(NAME, 37, 10, P, 3, 0.3),
  nameRules: [
    segment([NAME.x + 4, NAME.y + 1, 44], [NAME.x + 30, NAME.y + 1, 44], P),
    segment([NAME.x + 4, NAME.y + 1, 41.5], [NAME.x + 38, NAME.y + 1, 41.5], P),
    segment([NAME.x + 4, NAME.y + 1, 39], [NAME.x + 22, NAME.y + 1, 39], P),
  ].join(""),
  /** The PRD window on the +x side: a frame, a sheet behind the glass, the sheet's rule lines. */
  frame: slabOf(WINDOW_FRAME, 46, 36, P, 3, 0.5),
  sheet: sideMatrix([SIDE + 2.4, 6], 79, P, "right"),
  vents: [0, 1, 2, 3].map((i) => {
    const y = -36 + i * 9;
    return pathOf(
      [
        iso([SIDE, y, 14], P),
        iso([SIDE, y - 6, 14], P),
        iso([SIDE, y - 6, 17], P),
        iso([SIDE, y, 17], P),
      ],
      true,
    );
  }).join(""),
  slot: slabOf(plan(SIDE, -8, 2.2, 30, 1), 25, 8, P, 3, 0.4),
};

/* ---------- Deck: the gear train (drawn live), the hopper with the requests, the feed button ---------- */

const wall = (x: number, y: number, w: number, d: number) => slabOf(plan(x, y, w, d, 0.8), HOPPER_Z[0], HOPPER_Z[1] - HOPPER_Z[0], P, 3, 0.5);
const H = HOPPER;
const T = 3;

export const DECK_ART = {
  gearSeats: GEARS.map((g) => cylinder(g.cx, g.cy, g.r * 0.55, DECK_TOP, 0.01, P, 18).outline).join(""),
  axles: GEARS.map((g) => [cylinder(g.cx, g.cy, 2.6, GEAR_Z + GEAR_H, 1.4, P, 14), cylinder(g.cx, g.cy, 1.2, GEAR_Z + GEAR_H + 1.4, 1.6, P, 16)]),
  neck: slabOf(plan(H.x + 10, H.y + 10, H.w - 20, H.d - 20, 2), DECK_TOP, HOPPER_Z[0] - DECK_TOP, P, 3, 0.4),
  hopperFloor: slabOf(H, HOPPER_Z[0] - 2, 2, P, 3, 0.4),
  backWalls: [wall(H.x, H.y, H.w, T), wall(H.x, H.y, T, H.d)],
  frontWalls: [wall(H.x + H.w - T, H.y, T, H.d), wall(H.x, H.y + H.d - T, H.w, T)],
  rimBand: sideSeam(H, HOPPER_Z[1] - 4, P, 3),
  /** The fuzzy requests: crumpled notes, a sticky note, a chat bubble and a loose page, piled above the rim. */
  crumples: [
    cylinder(H.x + 14, H.y + 14, 7, HOPPER_Z[1] - 9, 12, P, 6, 0.4),
    cylinder(H.x + 34, H.y + 30, 6, HOPPER_Z[1] - 8, 10, P, 5, 0.4),
  ],
  sticky: slabOf(plan(H.x + 20, H.y + 8, 16, 16, 0.6), HOPPER_Z[1] + 1, 1, P, 2, 0.3),
  stickyRules: [0, 1, 2].map((i) => lineOnTop([H.x + 22, H.y + 12 + i * 3.5], [H.x + 22 + (i === 2 ? 7 : 12), H.y + 12 + i * 3.5], HOPPER_Z[1] + 2, P)).join(""),
  bubble: slabOf(plan(H.x + 6, H.y + 26, 22, 13, 6), HOPPER_Z[1] - 1, 4, P, 6, 0.5),
  bubbleDots: pointsAt([0, 1, 2].map((i) => [H.x + 12 + i * 5, H.y + 32.5, HOPPER_Z[1] + 3]), P),
  page: slabOf(plan(H.x + 30, H.y + 6, 14, 18, 0.4), HOPPER_Z[1] + 2.5, 0.6, P, 2, 0.2),
  pageRules: [0, 1, 2, 3].map((i) => lineOnTop([H.x + 32, H.y + 9 + i * 3.6], [H.x + 32 + (i === 3 ? 5 : 10), H.y + 9 + i * 3.6], HOPPER_Z[1] + 3.1, P)).join(""),
  buttonCollar: cylinder(BUTTON[0], BUTTON[1], 9, DECK_TOP, 2.4, P, 14, 0.4),
  buttonStem: cylinder(BUTTON[0], BUTTON[1], 4.5, DECK_TOP + 2.4, 2.4, P, 18),
};

/** The mushroom cap is its own piece so the live code can press it. */
export const BUTTON_CAP = cylinder(BUTTON[0], BUTTON[1], 7.5, DECK_TOP + 4.8, 3.6, P, 14, 0.8);
export const BUTTON_RING = ring(BUTTON[0], BUTTON[1], 4.6, DECK_TOP + 8.4, P, 28);

/* ---------- Conveyor: legs, back rail, belt, pusher housings ---------- */

const BACK_RAIL = plan(BELT.x + 2, BELT.y - 5, BELT.w - 4, 4, 1);
const HOUSING_FACE = BACK_RAIL.y;
const LEGS: Plane[] = [
  [BELT.x + 14, BELT.y + 4],
  [BELT.x + 14, BELT.y + BELT.d - 4],
  [BELT.x + BELT.w - 12, BELT.y + 4],
  [BELT.x + BELT.w - 12, BELT.y + BELT.d - 4],
];

export const BELT_ART = {
  legs: byDepth(LEGS).map(([x, y]) => [cylinder(x, y, 4, 0, 1.4, P, 20), cylinder(x, y, 2.4, 1.4, BELT_Z[0] - 1.4, P, 14)]),
  rail: slabOf(BACK_RAIL, BELT_Z[0] - 2, 9, P, 3, 0.5),
  railScrews: pointsAt(
    Array.from({ length: 9 }, (_, i) => [BACK_RAIL.x + 6 + i * ((BACK_RAIL.w - 12) / 8), BACK_RAIL.y + 4, BELT_Z[0] + 3.5]),
    P,
  ),
  belt: slabOf(BELT, BELT_Z[0], BELT_Z[1] - BELT_Z[0], P, 6, 0.6),
  beltSeam: sideSeam(BELT, BELT_Z[0] + 2, P, 6),
  housings: PUSH_X.map((x) => slabOf(plan(x - 7, BACK_RAIL.y - 16, 14, 16, 2), BELT_Z[0] + 2, 12, P, 3, 0.6)),
  housingCaps: PUSH_X.map((x) => cylinder(x, BACK_RAIL.y - 8, 3.2, BELT_Z[0] + 14, 2, P, 14, 0.3)),
};

/** Ribs across the belt top, a few more than fit so the live code can slide them by one gap. */
export const RIBS = Array.from({ length: Math.ceil(BELT.w / RIB_GAP) + 2 }, (_, n) => n - 1).map((i) =>
  lineOnTop([BELT.x + i * RIB_GAP, BELT.y + 1.2], [BELT.x + i * RIB_GAP, BELT.y + BELT.d - 1.2], BELT_Z[1], P),
).join("");
export const BELT_TOP = slabOf(insetPlan(BELT, 0.6), BELT_Z[1] - 0.01, 0.01, P, 6).top;

/** One pusher at rest: a rod from the housing and a paddle standing on the belt, built at the first pusher. */
export const PUSHER = {
  rod: slabOf(plan(PUSH_X[0] - 1.6, HOUSING_FACE - PUSH, 3.2, PUSH + PADDLE_Y - HOUSING_FACE, 1.4), BELT_Z[1] + 1.4, 3, P, 3, 0.3),
  paddle: slabOf(plan(PUSH_X[0] - 8, PADDLE_Y, 16, 2, 0.6), BELT_Z[1] + 0.4, 7, P, 3, 0.4),
};

/** The rod is built at full stroke and clipped at the housing face, so it slides out of it. */
export const ROD_CLIP = slabOf(plan(PUSH_X[0] - 2.2, HOUSING_FACE, 4.4, 60, 0), BELT_Z[1] + 1, 4, P, 2).fill;

export const CARD_ART = slabOf(plan(PUSH_X[0] - CARD.w / 2, CARD_Y, CARD.w, CARD.d, 0.8), BELT_Z[1], CARD.h, P, 3, 0.3);
export const CARD_RULES = [0, 1, 2].map((i) => lineOnTop([PUSH_X[0] - 5, CARD_Y + 3 + i * 3], [PUSH_X[0] + (i === 2 ? 0 : 5), CARD_Y + 3 + i * 3], BELT_Z[1] + CARD.h, P)).join("");

/** Clips cards entering from the machine slot so they emerge cleanly from inside the body. */
export const BELT_LANE_CLIP = slabOf(plan(SIDE + 2, -10, 150, 56, 0), BELT_Z[1] - 2, 16, P, 2).fill;

/* ---------- Trays: a floor and four walls each, the stack in between, true to scale ---------- */

export const STACK_PLAN = (x: number) => plan(x - CARD.w / 2 - 1, TRAY_Y + 7, CARD.w + 2, CARD.d + 2, 0.8);

export const TRAYS = PUSH_X.map((x, i) => {
  const t = plan(x - TRAY_W / 2, TRAY_Y, TRAY_W, TRAY_D, 2);
  const w = (px: number, py: number, pw: number, pd: number) => slabOf(plan(px, py, pw, pd, 0.6), 0, TRAY_WALL, P, 3, 0.4);
  const stack = STACK_PLAN(x);
  const top = 2 + OUTPUTS[i].count * STACK_UNIT;
  return {
    floor: slabOf(t, 0, 2, P, 4, 0.4),
    back: [w(t.x, t.y, t.w, 2.4), w(t.x, t.y, 2.4, t.d)],
    front: [w(t.x + t.w - 2.4, t.y, 2.4, t.d), w(t.x, t.y + t.d - 2.4, t.w, 2.4)],
    label: slabOf(plan(x - 7, t.y + t.d, 14, 0.6, 0.3), 3, 6, P, 2, 0.2),
    stack: slabOf(stack, 2, top - 2, P, 3, 0.3),
    /** One seam per ten items down the stack's visible sides. */
    stackSeams: Array.from({ length: Math.floor(OUTPUTS[i].count / 10) }, (_, k) => sideSeam(stack, 2 + (k + 1) * 10 * STACK_UNIT, P, 3)).join(""),
    top,
  };
});

/* ---------- Monitor: the prototype, on a stand ---------- */

const M = MONITOR;
export const MONITOR_ART = {
  foot: slabOf(plan(M.x + 12, M.y - 12, 34, 22, 4), 0, 3, P, 4, 0.6),
  neck: slabOf(plan(M.x + 24, M.y - 6, 10, 6, 1.5), 3, MONITOR_Z[0] + 4, P, 3, 0.4),
  body: slabOf(M, MONITOR_Z[0], MONITOR_Z[1] - MONITOR_Z[0], P, 3, 0.8),
  glass: slabOf(plan(M.x + 4, M.y + M.d, M.w - 8, 0.8, 0.6), MONITOR_Z[0] + 5, MONITOR_Z[1] - MONITOR_Z[0] - 9, P, 2, 0.2),
  screen: sideMatrix([M.x + 4, M.y + M.d + 0.8], MONITOR_Z[1] - 4, P, "left"),
  screenW: M.w - 8,
  screenH: MONITOR_Z[1] - MONITOR_Z[0] - 9,
  power: iso([M.x + M.w - 4, M.y + M.d, MONITOR_Z[0] + 2.5], P),
};

/* ---------- Desk things: a cactus in a pot, a cup of coffee, a sticky note ---------- */

const [px, py] = PLANT;
const [cx, cy] = CUP;
export const DESK_ART = {
  pot: cylinder(px, py, 11, 0, 14, P, 18, 0.6),
  potRim: cylinder(px, py, 12, 14, 3, P, 18, 0.6),
  soil: ring(px, py, 9.6, 17, P, 32),
  cactus: cylinder(px, py, 5.6, 17, 26, P, 18, 0.4),
  cactusTop: cylinder(px, py, 4, 43, 2, P, 14),
  ribs: knurl(px, py, 5.6, 17.4, 42.6, 14, P, 0.3),
  armStub: slabOf(plan(px + 4, py - 1.5, 6, 3, 1.4), 25, 3, P, 3),
  arm: cylinder(px + 10, py, 2.6, 25, 9, P, 14, 0.3),
  armTop: cylinder(px + 10, py, 1.6, 34, 1, P, 16),
  saucer: cylinder(cx, cy, 10, 0, 1.6, P, 18, 0.5),
  cup: cylinder(cx, cy, 6, 1.6, 10, P, 14, 0.6),
  coffee: cylinder(cx, cy, 4.8, 11.6, 0.01, P, 22),
  handle: slabOf(plan(cx + 5.4, cy - 1, 4.2, 2, 0.8), 4, 6, P, 3),
  cupBand: sideArc(cx, cy, 6, 8.6, P, 24),
  note: slabOf(plan(-120, 40, 13, 13, 0.4), 0, 0.5, P, 2, 0.2),
  noteRules: [0, 1, 2].map((i) => lineOnTop([-118, 44 + i * 3], [-118 + (i === 2 ? 5 : 9), 44 + i * 3], 0.5, P)).join(""),
};


/** The monitor's cable: out of the skirt, along the floor behind the belt, into the monitor's foot. */
export const CABLE = {
  run: onTop(
    [
      [-52, -38],
      [-20, -38],
      [-12, -42],
      [118, -42],
      [126, -34],
      [MONITOR.x + 12, -34],
    ],
    1,
    P,
  ),
  plugs: [slabOf(plan(-54, -40.5, 5, 5, 1), 0, 4, P, 3, 0.3), slabOf(plan(MONITOR.x + 8, -36.5, 4.5, 5, 1), 0, 4, P, 3, 0.3)],
};
