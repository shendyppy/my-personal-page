"use client";

import { useEffect, useRef } from "react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

import { gsap } from "@/lib/gsap";

gsap.registerPlugin(DrawSVGPlugin);

/** A link that gets circled in pencil on hover or focus. The circle draws instantly under reduced motion. */
export const PencilLink = ({ children, ...props }: React.ComponentProps<"a">) => {
  const path = useRef<SVGPathElement>(null);
  useEffect(() => {
    gsap.set(path.current, { drawSVG: "0%" });
  }, []);
  const circle = (to: "0%" | "100%") => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(path.current, { drawSVG: to, duration: still ? 0 : to === "0%" ? 0.25 : 0.6, ease: "power2.inOut", overwrite: true });
  };
  return (
    <a
      {...props}
      className="relative -ml-4 inline-block px-4 py-2 font-bold underline decoration-accent decoration-2 underline-offset-8"
      onPointerEnter={() => circle("100%")}
      onPointerLeave={() => circle("0%")}
      onFocus={() => circle("100%")}
      onBlur={() => circle("0%")}
    >
      {children}
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" fill="none" aria-hidden className="pointer-events-none absolute -inset-1 size-[calc(100%+0.5rem)] text-foreground">
        <path ref={path} d="M52 4C22 2 4 11 4 21s20 16 48 15 46-8 44-18S76 5 40 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </a>
  );
};
