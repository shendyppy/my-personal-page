"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { Job } from "@/content/site";
import { gsap, withMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

/**
 * The CV timeline, word for word. Large screens run a line down the middle with the roles on alternate sides,
 * each card tucked half under the one before; smaller screens keep the line on the left. Each role is a comic
 * whisper balloon (dashed outline, a tail pointing at its dot, see `.whisper`). A tomato fill follows the reader down
 * the line; as a role scrolls in, its dot pops, the balloon pops out of its tail and the lines inside settle one by
 * one. The current role's dot pulses.
 * Reduced motion shows it all, still, with the line filled.
 */
export const Timeline = ({ jobs }: { jobs: Job[] }) => {
  const root = useRef<HTMLOListElement>(null);

  useEffect(
    () =>
      withMotion(root.current, () => {
        const ol = root.current!;
        const wide = window.matchMedia("(min-width: 64rem)").matches;
        gsap.from("[data-fill]", { scaleY: 0, ease: "none", scrollTrigger: { trigger: ol, start: "top 60%", end: "bottom 60%", scrub: 0.6 } });
        gsap.utils.toArray<HTMLElement>("[data-card]", ol).forEach((card) => {
          const fromRight = wide && card.dataset.card === "left";
          gsap
            .timeline({ scrollTrigger: { trigger: card, start: "top 85%", once: true } })
            .from(card.parentElement!.querySelector("[data-dot]"), { scale: 0, duration: 0.4, ease: "back.out(3)" })
            .from(
              card,
              { autoAlpha: 0, scale: 0.4, rotate: fromRight ? 6 : -6, transformOrigin: fromRight ? "100% 32px" : "0% 32px", duration: 0.7, ease: "back.out(1.6)" },
              0.1,
            )
            .from(card.querySelectorAll("[data-line]"), { autoAlpha: 0, y: 10, duration: 0.35, stagger: 0.06, ease: "power2.out" }, 0.35);
        });
      }),
    [],
  );

  return (
    <ol ref={root} className="relative">
      <span aria-hidden className="absolute top-3 bottom-3 left-[11px] w-0.5 bg-line lg:left-1/2 lg:-translate-x-1/2" />
      <span aria-hidden data-fill className="absolute top-3 bottom-3 left-[11px] w-0.5 origin-top bg-accent lg:left-1/2 lg:-translate-x-1/2" />
      {jobs.map((job, i) => {
        const left = i % 2 === 1;
        return (
          <li
            key={`${job.org}-${job.period}`}
            className={cn("relative pb-8 pl-8 last:pb-0 lg:w-1/2 lg:pb-0", i > 0 && "lg:-mt-24", left ? "lg:pr-10 lg:pl-0" : "lg:ml-auto lg:pl-10")}
          >
            <span
              aria-hidden
              data-dot
              data-current={job.period.includes("Present") || undefined}
              className={cn(
                "timeline-dot absolute top-[30px] left-[7px] size-2.5 rounded-full bg-accent ring-4 ring-background sm:top-[34px]",
                left ? "lg:right-0 lg:left-auto lg:translate-x-1/2" : "lg:left-0 lg:-translate-x-1/2",
              )}
            />
            <div
              data-card={left ? "left" : "right"}
              className="whisper p-5 sm:p-6"
            >
              <p data-line className="w-fit rounded-full border border-line px-3 py-1 text-sm font-semibold">{job.period}</p>
              <h3 data-line className="mt-3 text-2xl font-bold" style={{ fontStretch: "80%" }}>
                {job.role}
              </h3>
              <p data-line className="mt-1 text-muted-foreground">
                {[job.org, job.domain, job.type].filter(Boolean).join(", ")} · {job.location}
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                {job.points.map((point) => (
                  <li key={point} data-line className="text-pretty">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ol>
  );
};
