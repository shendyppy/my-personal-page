"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { gearRing } from "./view";
import "./spec-machine.css";

const MIN_MS = 500; // long enough to read as a beat of the machine, not a flicker
const GIVE_UP_MS = 8000; // never leave the overlay up if a navigation fails

const gearPath = (cx: number, cy: number, teeth: number, angle: number) =>
  `M${gearRing(cx, cy, teeth, angle)
    .map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`)
    .join("L")}Z`;

// Two meshing gears from the spec machine, flat; the small one is offset half a tooth so the teeth interlock.
const BIG = gearPath(0, 0, 12, 0);
const SMALL = gearPath(16, 0, 8, Math.PI / 8);

/**
 * Between pages, the machine's gears turn: any click on a link to another page of this site shows them until the new
 * page is in, for at least MIN_MS. Static pages are near instant, so this is a beat, not a wait.
 */
export const RouteGear = () => {
  const pathname = usePathname();
  const [busy, setBusy] = useState(false);
  const since = useRef(0);

  useEffect(() => {
    // Capture phase: next/link cancels the click's default before it bubbles.
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const a = (event.target as Element).closest?.("a");
      if (!a || a.target || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      since.current = performance.now();
      setBusy(true);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => setBusy(false), Math.max(0, MIN_MS - (performance.now() - since.current)));
    return () => window.clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    if (!busy) return;
    const t = window.setTimeout(() => setBusy(false), GIVE_UP_MS);
    return () => window.clearTimeout(t);
  }, [busy]);

  return (
    <div className="route-gear" data-busy={busy || undefined} role="status" aria-live="polite">
      <span className="sr-only">{busy ? "Loading the page" : ""}</span>
      <svg viewBox="-14 -14 42 28" aria-hidden="true">
        <path className="rg-big" d={BIG} />
        <path className="rg-small" d={SMALL} />
        <circle cx={0} cy={0} r={2.2} />
        <circle cx={16} cy={0} r={1.6} />
      </svg>
    </div>
  );
};
