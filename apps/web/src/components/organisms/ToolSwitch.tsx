"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

import { gsap, withMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, SplitText);

type Group = { group: string; items: string[] };

/** One palette colour per group, used for the chip dots and the rail. */
const TINTS = ["var(--violet)", "var(--tomato)", "var(--teal)", "var(--rose)", "var(--ink)"];

/**
 * The toolbox as one card that changes group as the page scrolls. The track is taller than the screen and the
 * stage inside it is CSS-sticky (no GSAP pin); a ScrollTrigger on the track picks the group from its progress,
 * and the rail beside it jumps to a group. Each switch lifts the title letter by letter and deals the chips in.
 * Reduced motion: no track, no rail, every group shown at once.
 */
export const ToolSwitch = ({ groups, head }: { groups: Group[]; head: ReactNode }) => {
  const track = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const direction = useRef(1);

  useEffect(
    () =>
      withMotion(track.current, () => {
        const el = track.current!;
        trigger.current = ScrollTrigger.create({
          trigger: el,
          start: () => `top ${document.querySelector("header")?.offsetHeight ?? 0}px`,
          end: "bottom bottom",
          onUpdate: (self) => {
            direction.current = self.direction;
            setActive(Math.min(groups.length - 1, Math.floor(self.progress * groups.length)));
          },
        });
        return () => trigger.current?.kill();
      }),
    [groups.length],
  );

  useEffect(() => {
    const panel = track.current?.querySelector<HTMLElement>(`[data-panel="${active}"]`);
    if (!panel) return;
    return withMotion(panel, () => {
      const split = SplitText.create(panel.querySelector("h3")!, { type: "chars", mask: "chars" });
      const tl = gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(panel, { y: 28 * direction.current, duration: 0.45 })
        .from(split.chars, { yPercent: 110 * direction.current, duration: 0.5, stagger: 0.025 }, 0)
        .from("[data-count]", { autoAlpha: 0, x: -8, duration: 0.3 }, 0.15)
        .from(
          "[data-chip]",
          { autoAlpha: 0, y: 14, scale: 0.85, rotate: () => gsap.utils.random(-8, 8), duration: 0.45, stagger: 0.03, ease: "back.out(2)" },
          0.1,
        );
      return () => {
        tl.kill();
        split.revert();
      };
    });
  }, [active]);

  const jump = (i: number) => {
    const st = trigger.current;
    if (st) window.scrollTo({ top: st.start + ((i + 0.5) / groups.length) * (st.end - st.start), behavior: "smooth" });
  };

  return (
    <div
      ref={track}
      style={{ "--extra": `${(groups.length - 1) * 35}svh` } as CSSProperties}
      className="motion-safe:h-[calc(100svh-var(--header-h)+var(--extra))]"
    >
      <div className="motion-safe:sticky motion-safe:top-[var(--header-h)] motion-safe:flex motion-safe:min-h-[calc(100svh-var(--header-h))] motion-safe:flex-col motion-safe:justify-center">
        <div className="container-page py-16 motion-safe:py-6 sm:motion-safe:py-10">
          {head}
          <div className="motion-safe:grid motion-safe:gap-6 lg:motion-safe:grid-cols-[14rem_1fr] lg:motion-safe:gap-12">
            <ol className="hidden motion-safe:flex motion-safe:gap-1.5 lg:motion-safe:flex-col lg:motion-safe:gap-0" aria-label="Toolbox groups">
              {groups.map(({ group }, i) => (
                <li key={group} className="flex-1">
                  <button
                    type="button"
                    onClick={() => jump(i)}
                    aria-current={i === active || undefined}
                    style={{ "--c": TINTS[i] } as CSSProperties}
                    className={cn(
                      "group flex min-h-11 w-full items-center gap-3 rounded-md text-left lg:min-h-0 text-muted-foreground transition-colors hover:text-foreground lg:py-2",
                      i === active && "text-foreground",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "h-1.5 w-full rounded-full bg-line transition-[background-color,scale] duration-300 lg:size-2.5 lg:w-2.5 lg:shrink-0",
                        i === active && "bg-[var(--c)] lg:scale-150",
                      )}
                    />
                    <span className="font-semibold max-lg:sr-only">{group}</span>
                  </button>
                </li>
              ))}
            </ol>

            <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 motion-safe:gap-0 motion-safe:sm:grid-cols-1">
              {groups.map(({ group, items }, i) => (
                <article
                  key={group}
                  data-panel={i}
                  style={{ "--c": TINTS[i] } as CSSProperties}
                  className={cn("motion-safe:[grid-area:1/1]", i !== active && "motion-safe:invisible")}
                >
                  <p data-count className="text-sm font-semibold text-muted-foreground tabular-nums">
                    {String(i + 1).padStart(2, "0")} / {String(groups.length).padStart(2, "0")} · {items.length} {i === groups.length - 1 ? "languages" : "skills"}
                  </p>
                  <h3 className="head mt-2 text-4xl leading-[1.2] sm:text-5xl lg:text-6xl">{group}</h3>
                  <ul className="mt-4 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
                    {items.map((item) => (
                      <li
                        key={item}
                        data-chip
                        className="flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm font-medium sm:px-3.5 sm:py-1.5 sm:text-[0.95rem] shadow-[0_1px_0_var(--line)]"
                      >
                        <span aria-hidden className="size-2 rounded-full bg-[var(--c)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
