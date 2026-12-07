"use client";

import { useEffect } from "react";

/** Lets Escape dismiss a tooltip that hover or focus opened; it comes back the next time the control is entered. */
export const TooltipEscape = () => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      document.querySelectorAll<HTMLElement>(".tip-host:hover, .tip-host:focus-visible").forEach((el) => (el.dataset.dismissed = "true"));
    };
    const reset = (e: Event) => (e.target as Element).closest?.(".tip-host")?.removeAttribute("data-dismissed");
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerout", reset);
    document.addEventListener("focusout", reset);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerout", reset);
      document.removeEventListener("focusout", reset);
    };
  }, []);
  return null;
};
