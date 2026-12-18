"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { sideSeam, slabOf, translateAlong, type SolidPaths } from "@/lib/iso/iso-kit";
import { CUES, cue } from "@/lib/sound";

import { Callout } from "./Callout";
import { BUTTON_AT, type PartKey } from "./parts";
import { BELT_Z, CARD, GEARS, gearAngles, gearPaths, OUTPUTS, P, PUSH, PUSH_X, RIB_GAP, STACK_UNIT, TRAY_Y } from "./view";

/* The run, as a pure timeline: nine cards emerge from the slot, ride the belt without colliding with
   an extended pusher, are swept over their tray, and drop behind the tray's front wall directly onto
   the stack as the prototype monitor fills. */

const RESET = 0.45; // seconds at the start of a run to smoothly clear resting stacks
const READ = 1.0; // seconds the request spends in the hopper and the gears
const GAP = 0.96; // seconds between card spawns (guarantees each pusher retracts before the next card passes)
const SPEED = 78; // belt speed, units per second
const SWEEP = 0.3;
const RETRACT = 0.26;
const DROP = 0.28;
const GROW = 0.32;
const CARDS = 9;
const START_X = -56; // starts inside the body slot, clipped cleanly at the slot opening

const clamp = (u: number) => Math.min(1, Math.max(0, u));
const ease = (u: number) => {
  const c = clamp(u);
  return c * c * (3 - 2 * c);
};
const easeOut = (u: number) => 1 - (1 - clamp(u)) ** 3;
const easeIn = (u: number) => {
  const c = clamp(u);
  return c * c;
};

export const TIMES = Array.from({ length: CARDS }, (_, k) => {
  const tray = k % 3;
  const spawn = READ + k * GAP;
  const arrive = spawn + (PUSH_X[tray] - START_X) / SPEED;
  const swept = arrive + SWEEP;
  return { tray, spawn, arrive, swept, landed: swept + DROP };
});
export const END = Math.max(...TIMES.map((c) => c.landed)) + GROW + 0.35;
const LAST_ARRIVAL = Math.max(...TIMES.map((c) => c.arrive));

export function fractions(t: number) {
  return OUTPUTS.map((_, i) => TIMES.filter((c) => c.tray === i).reduce((sum, c) => sum + ease((t - c.landed) / GROW), 0) / 3);
}

export function pusherAt(i: number, t: number) {
  let out = 0;
  for (const c of TIMES) {
    if (c.tray !== i) continue;
    if (t >= c.arrive && t < c.swept) out = Math.max(out, easeOut((t - c.arrive) / SWEEP));
    else if (t >= c.swept && t < c.swept + RETRACT) out = Math.max(out, 1 - ease((t - c.swept) / RETRACT));
  }
  return out * PUSH;
}

export function beltCardAt(k: number, t: number) {
  const c = TIMES[k];
  if (t < c.spawn || t >= c.swept) return null;
  if (t < c.arrive) return { dx: START_X + SPEED * (t - c.spawn) - PUSH_X[0], dy: 0 };
  return { dx: PUSH_X[c.tray] - PUSH_X[0], dy: Math.max(0, pusherAt(c.tray, t) - 1) };
}

function trayDropAt(i: number, t: number, stackH: number) {
  for (const c of TIMES) {
    if (c.tray !== i || t < c.swept || t >= c.landed) continue;
    const u = (t - c.swept) / DROP;
    const stackTop = 2 + stackH;
    const dz = -(BELT_Z[1] - stackTop) * easeIn(u);
    const alpha = u > 0.85 ? (1 - u) / 0.15 : 1;
    return { dx: PUSH_X[i] - PUSH_X[0], dy: PUSH - 1, dz, alpha };
  }
  return null;
}


function setSolid(group: Element | null, paths: SolidPaths) {
  if (!group) return;
  const set = (selector: string, d: string | undefined) => group.querySelector(selector)?.setAttribute("d", d ?? "");
  set(".iso-fill", paths.fill);
  group.querySelectorAll(".iso-shade").forEach((node, i) => node.setAttribute("d", paths.shades[i] ?? ""));
  set(".iso-top", paths.top);
  set(".iso-crease", paths.crease);
  set(".iso-bevel", paths.bevel);
  set(".iso-edge", paths.outline);
}

const STACKS = PUSH_X.map((x) => ({ x: x - CARD.w / 2 - 1, y: TRAY_Y + 7, w: CARD.w + 2, d: CARD.d + 2, r: 0.8 }));


export function SpecMachineLive({ summary, children }: { summary: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const start = useRef<() => void>(() => {});
  const [active, setActive] = useState<PartKey | null>(null);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = (key: string) => el.querySelector(`[data-live="${key}"]`);
    const status = el.querySelector("[data-status]");
    const announce = (text: string) => {
      if (status) status.textContent = text;
    };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    let runAt: number | null = null; // seconds into the current run, or null at rest
    let turn = 0;
    let spin = 0.35;
    let beltSpeed = 0;
    let ribs = 0;
    let visible = false;
    let frame = 0;
    let last = 0;
    let ready = false; // the loop waits until the page has loaded and settled, so it never competes with first paint
    const heights = [NaN, NaN, NaN];

    const pose = (t: number | null) => {
      const f =
        t === null
          ? [1, 1, 1]
          : t < RESET
            ? [1 - ease(t / RESET), 1 - ease(t / RESET), 1 - ease(t / RESET)]
            : fractions(t);

      OUTPUTS.forEach((o, i) => {
        const h = Math.max(0.3, o.count * STACK_UNIT * f[i]);
        // A stack is rebuilt only while it grows or resets; at rest and between cards it keeps its paths.
        if (Math.abs(h - heights[i]) >= 0.01) {
          heights[i] = h;
          const stack = q(`stack-${i}`);
          setSolid(stack, slabOf(STACKS[i], 2, h, P, 3, 0.3));
          stack?.querySelector(".sm-seams")?.setAttribute(
            "d",
            Array.from({ length: Math.floor(o.count / 10) }, (_, k) => (k + 1) * 10 * STACK_UNIT)
              .filter((z) => z < h - 0.2)
              .map((z) => sideSeam(STACKS[i], 2 + z, P, 3))
              .join(""),
          );
        }
        const drop = t === null ? null : trayDropAt(i, t, h);
        const dropEl = q(`drop-${i}`);
        dropEl?.setAttribute("opacity", drop ? drop.alpha.toFixed(2) : "0");
        if (drop) dropEl?.setAttribute("transform", translateAlong(P, [drop.dx, drop.dy, drop.dz]));

        const flash = t === null ? 0 : Math.max(0, ...TIMES.filter((c) => c.tray === i).map((c) => 1 - Math.abs(t - c.landed) / 0.35));
        const lit = t === null ? 1 : clamp(0.25 + 0.5 * f[i] + 0.55 * flash);
        q(`lamp-${i}`)?.setAttribute("opacity", lit.toFixed(2));
        q(`ui-card-${i}`)?.setAttribute("opacity", t === null ? "1" : (0.35 + 0.65 * clamp(f[i] * 1.4)).toFixed(2));

        const dy = t === null ? 0 : pusherAt(i, t);
        const along = translateAlong(P, [0, dy, 0]);
        q(`rod-${i}`)?.setAttribute("transform", along);
        q(`paddle-${i}`)?.setAttribute("transform", along);
      });

      const avg = (f[0] + f[1] + f[2]) / 3;
      q("ui-fill")?.setAttribute("width", (t === null ? 17 : Math.max(0.5, 17 * avg)).toFixed(2));

      for (let k = 0; k < CARDS; k++) {
        const card = q(`card-${k}`);
        const c = t === null ? null : beltCardAt(k, t);
        card?.setAttribute("opacity", c ? "1" : "0");
        if (c) card?.setAttribute("transform", translateAlong(P, [c.dx, c.dy, 0]));
      }
      const press = t !== null && t < 0.24 ? Math.sin((Math.PI * t) / 0.24) * 2.4 : 0;
      q("cap")?.setAttribute("transform", translateAlong(P, [0, 0, -press]));
      const jiggle = t !== null && t < READ ? Math.sin(t * 24) * 0.65 * (1 - t / READ) - Math.sin((Math.PI * t) / READ) * 1.6 : 0;
      q("pile")?.setAttribute("transform", translateAlong(P, [0, 0, jiggle]));
      q("ribs")?.setAttribute("transform", translateAlong(P, [ribs, 0, 0]));
      const angles = gearAngles(turn);
      GEARS.forEach((g, i) => setSolid(q(`gear-${i}`), gearPaths(g, angles[i])));
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      if (runAt !== null) {
        runAt += dt;
        if (runAt >= END) {
          runAt = null;
          cue(CUES.done);
          announce(`Done: ${summary}`);
        }
      }
      const activeBelt = runAt !== null && runAt >= TIMES[0].spawn - 0.25 && runAt < LAST_ARRIVAL + 0.15;
      const targetBelt = activeBelt ? SPEED : 0;
      beltSpeed += (targetBelt - beltSpeed) * (1 - Math.exp(-dt * 8));
      if (beltSpeed > 0.2) ribs = (ribs + beltSpeed * dt) % RIB_GAP;

      const target = runAt === null ? 0.35 : runAt < LAST_ARRIVAL + 0.6 ? 2.6 : 0.6;
      spin += (target - spin) * (1 - Math.exp(-dt * 3));
      turn += spin * dt;
      pose(runAt);
      frame = visible ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (still.matches || !visible || !ready || frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    start.current = () => {
      cue(CUES.press);
      if (still.matches) {
        announce(`Done: ${summary}`);
        return;
      }
      runAt = 0;
      announce("The machine is reading a request.");
      ready = true;
      wake();
    };

    // The machine never runs by itself: after the page has settled the gears idle; a run starts only on a press.
    let settleTimer = 0;
    const onLoad = () =>
      (settleTimer = window.setTimeout(() => {
        ready = true;
        wake();
      }, 1200));
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && ready) wake();
    });
    io.observe(el);

    // A part under the pointer, under keyboard focus or tapped shows its callout; a touch keeps it until the next tap.
    const partOf = (event: Event) => ((event.target as Element).closest?.("[data-part]")?.getAttribute("data-part") ?? null) as PartKey | null;
    const over = (event: Event) => {
      if ((event as PointerEvent).pointerType !== "touch") setActive(partOf(event));
    };
    const out = (event: Event) => {
      if ((event as PointerEvent).pointerType !== "touch") setActive(null);
    };
    const onButton = (event: Event) => Boolean((event.target as Element).closest?.('[data-live="button"]'));
    const press = (event: Event) => {
      if (onButton(event)) {
        setPressed(true);
        start.current();
      }
      setActive(partOf(event));
    };
    const key = (event: KeyboardEvent) => {
      if ((event.key === "Enter" || event.key === " ") && onButton(event)) {
        event.preventDefault();
        setPressed(true);
        start.current();
      }
    };
    el.addEventListener("pointerover", over);
    el.addEventListener("focusin", over);
    el.addEventListener("pointerleave", out);
    el.addEventListener("focusout", out);
    el.addEventListener("click", press);
    el.addEventListener("keydown", key);

    return () => {
      io.disconnect();
      window.clearTimeout(settleTimer);
      window.removeEventListener("load", onLoad);
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerover", over);
      el.removeEventListener("focusin", over);
      el.removeEventListener("pointerleave", out);
      el.removeEventListener("focusout", out);
      el.removeEventListener("click", press);
      el.removeEventListener("keydown", key);
    };
  }, [summary]);

  return (
    <figure className="sm-plate" ref={root}>
      <div className="sm-stage">
        {children}
        {!pressed && (
          <div className="sm-whisper" aria-hidden="true" style={{ "--x": BUTTON_AT[0], "--y": BUTTON_AT[1] } as React.CSSProperties}>
            <svg viewBox="0 0 96 64" fill="none">
              <path className="sm-whisper-halo" d="M90 10C70 6 44 12 30 30S12 54 6 58M5 46L6 58L18 55" />
              <path d="M90 10C70 6 44 12 30 30S12 54 6 58M5 46L6 58L18 55" />
            </svg>
            <span>psst… press me</span>
          </div>
        )}
        <Callout part={active} />
      </div>
      <p className="sr-only" data-status="" aria-live="polite" />
    </figure>
  );
}
