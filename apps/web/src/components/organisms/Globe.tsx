"use client";

import { Earth, LoaderCircle } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * The one live 3D moment: a globe lit by today's real sunlight, with a pin on Jakarta.
 * Opt-in, so three.js and the textures (~450 KB) load only when someone asks for them.
 * The poster stays, with a loading pill on it, until the first frame can show.
 */
export const Globe = () => {
  const host = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!on || !host.current) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    import("@/lib/globe")
      .then(({ mountGlobe }) => {
        if (!cancelled && host.current) cleanup = mountGlobe(host.current, reduced, () => !cancelled && setReady(true));
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [on]);

  return (
    <div className="relative mx-auto aspect-square w-full">
      {on && !failed && (
        <div
          ref={host}
          role="img"
          aria-label="A 3D globe lit by today's sunlight, with a pin on Jakarta. Drag to spin it."
          className={cn("absolute inset-0 cursor-grab touch-none transition-opacity duration-500 active:cursor-grabbing", ready ? "opacity-100" : "opacity-0")}
        />
      )}
      {!ready && (
        <div className="absolute inset-0 grid place-items-center">
          <Image src="/assets/earth/poster.webp" alt="" width={704} height={704} className="absolute inset-0 size-full rounded-full mix-blend-multiply" />
          <button
            type="button"
            onClick={() => setOn(true)}
            disabled={on || failed}
            aria-busy={on && !failed}
            className="relative inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 font-semibold text-surface active:scale-95 disabled:active:scale-100"
          >
            {on && !failed ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : <Earth aria-hidden className="size-4" />}
            {failed ? "3D needs WebGL" : on ? "Loading the globe" : "Spin up the globe"}
          </button>
        </div>
      )}
    </div>
  );
};
