"use client";

import { useEffect, useState } from "react";

import { useWibClock } from "@/hooks/useWibClock";

/** Live Jakarta time, so a visitor knows whether a reply comes today. Empty until mounted. */
export const LocalTime = () => <span suppressHydrationWarning>{useWibClock() || "–"}</span>;

/** How far Jakarta (UTC+7, no daylight saving) sits from the visitor's own clock, in plain words. */
export const TimeGap = () => {
  const [gap, setGap] = useState("");
  useEffect(() => {
    const tick = () => {
      const diff = 420 + new Date().getTimezoneOffset();
      if (diff === 0) {
        setGap("the same time as you");
        return;
      }
      const abs = Math.abs(diff);
      const h = Math.floor(abs / 60);
      const m = abs % 60;
      const amount = m ? `${h}h ${m}m` : `${h} hour${h === 1 ? "" : "s"}`;
      setGap(diff > 0 ? `${amount} ahead of where you are` : `${amount} behind where you are`);
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{gap}</span>;
};
