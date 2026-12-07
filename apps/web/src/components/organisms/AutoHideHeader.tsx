"use client";

import { useEffect, useState } from "react";

/**
 * The sticky header slides away while the reader scrolls down and comes back on the first scroll up (or when a
 * control inside it takes keyboard focus). It never hides over the first screen's top.
 */
export const AutoHideHeader = ({ children }: { children: React.ReactNode }) => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 80);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-hidden={hidden}
      className="sticky top-0 z-40 h-[var(--header-h)] border-b border-line bg-background transition-transform duration-300 ease-out data-[hidden=true]:not-focus-within:-translate-y-full"
    >
      {children}
    </header>
  );
};
