import gsap from "gsap";

export { gsap };

/**
 * Runs `motion` only when the visitor has not asked for reduced motion; otherwise runs `still`
 * (which should show every final state). Returns the cleanup for useEffect.
 */
export const withMotion = (scope: Element | null, motion: () => void | (() => void), still?: () => void) => {
  const mm = gsap.matchMedia(scope ?? undefined);
  mm.add({ ok: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" }, (ctx) =>
    (ctx.conditions as { ok: boolean }).ok ? motion() : still?.(),
  );
  return () => mm.revert();
};
