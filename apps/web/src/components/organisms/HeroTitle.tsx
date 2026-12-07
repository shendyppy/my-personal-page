"use client";

import { useEffect, useRef } from "react";
import { SplitText } from "gsap/SplitText";

import { gsap, withMotion } from "@/lib/gsap";

gsap.registerPlugin(SplitText);

/** The page-load moment: the headline's letters hop into place, once. The text is static HTML (LCP) either way. */
export const HeroTitle = () => {
  const root = useRef<HTMLDivElement>(null);

  useEffect(
    () =>
      withMotion(root.current, () => {
        const split = SplitText.create(root.current!.querySelector("h1")!, { type: "chars" });
        gsap.from(split.chars, { yPercent: 30, opacity: 0.2, duration: 0.7, ease: "back.out(2)", stagger: 0.03 });
        return () => split.revert();
      }),
    [],
  );

  return (
    <div ref={root}>
      <h1 className="head text-[clamp(3.25rem,min(13vw,11svh),6.25rem)] text-left">
        <span className="block whitespace-nowrap">Product</span>
        <span className="block whitespace-nowrap">Analyst</span>
      </h1>
      <p className="head mt-3 text-2xl font-bold sm:text-3xl">and frontend-focused full stack engineer</p>
    </div>
  );
};
