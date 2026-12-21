"use client";

import { useEffect, useRef } from "react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { gsap, withMotion } from "@/lib/gsap";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

/**
 * A numbered sequence. As each step scrolls in once, its number bubble fills and a tick draws.
 * With reduced motion every step shows done at once.
 */
export const StepList = ({ steps }: { steps: { title: string; body: string }[] }) => {
  const root = useRef<HTMLOListElement>(null);

  useEffect(
    () =>
      withMotion(
        root.current,
        () => {
          gsap.utils.toArray<HTMLElement>("[data-step]", root.current).forEach((li) => {
            const tick = li.querySelector("[data-tick] path");
            ScrollTrigger.create({
              trigger: li,
              start: "top 75%",
              onEnter: () => {
                if (li.dataset.done) return;
                li.dataset.done = "true";
                gsap.set(tick, { opacity: 1 });
                gsap.fromTo(tick, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.4, delay: 0.25, ease: "power1.out" });
              },
            });
          });
        },
        () => root.current?.querySelectorAll<HTMLElement>("[data-step]").forEach((li) => (li.dataset.done = "true")),
      ),
    [],
  );

  return (
    <ol ref={root} className="space-y-8">
      {steps.map((s, i) => (
        <li key={s.title} data-step className="group grid grid-cols-[2.5rem_1fr] gap-5">
          <span className="grid size-10 place-items-center rounded-full border-[1.5px] border-line font-bold transition-colors duration-300 group-data-[done=true]:border-foreground group-data-[done=true]:bg-foreground group-data-[done=true]:text-surface">
            {i + 1}
          </span>
          <div>
            <h3 className="flex items-center gap-2 text-xl font-bold">
              {s.title}
              <svg data-tick viewBox="0 0 16 16" fill="none" aria-hidden className="size-5 shrink-0 text-done">
                <path className="pencil" d="M2.5 8.5 6.5 12.5 13.5 3.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </h3>
            <p className="mt-1 text-muted-foreground text-pretty">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
};
