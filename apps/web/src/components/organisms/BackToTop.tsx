"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * A sun-yellow press button that pops up in the bottom corner once the first screen is behind you, pulses softly
 * while it waits, and takes you back to the top. Hidden, it is out of the tab order and the accessibility tree.
 */
export const BackToTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => setShow(window.scrollY > window.innerHeight * 0.9);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      data-tone="sun"
      data-show={show}
      onClick={() => window.scrollTo({ top: 0 })}
      className="press to-top right-5 bottom-6 z-40 size-12 sm:right-8 sm:bottom-8"
    >
      <span className="press-face">
        <ArrowUp aria-hidden />
      </span>
    </button>
  );
};
