"use client";

import { useWibClock } from "@/hooks/useWibClock";

/** Live Jakarta time, so a visitor knows whether a reply comes today. Empty until mounted. */
export const LocalTime = () => <span suppressHydrationWarning>{useWibClock() || "–"}</span>;
