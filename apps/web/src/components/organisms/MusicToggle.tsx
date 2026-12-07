"use client";

import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";

import { playNotes, startAudio, stopAudio, type Note } from "@/lib/sound";

/* An original, calm town loop in D minor pentatonic (see lib/sound). Lengths are in eighths; both voices span four
   bars of eight eighths. */
const LEAD: Note[] = [
  [69, 2], [74, 1], [72, 1], [69, 2], [67, 2],
  [65, 2], [67, 1], [69, 1], [62, 4],
  [65, 2], [67, 1], [69, 1], [72, 2], [74, 2],
  [72, 1], [69, 1], [67, 2], [69, 4],
];
const BASS: Note[] = [
  [50, 4], [57, 4], [48, 4], [55, 4], [46, 4], [53, 4], [48, 4], [55, 4],
];
const EIGHTH = 60 / 84 / 2;
const LOOP = 32 * EIGHTH;

/**
 * Background music, off until pressed. It lives in the layout, so it keeps playing across pages; it pauses while
 * the tab is hidden and stops for good on a second press. While it plays, the machine's red button has its cues.
 */
export const MusicToggle = () => {
  const [on, setOn] = useState(false);
  const timer = useRef(0);
  const audio = useRef<ReturnType<typeof startAudio>>(null);

  useEffect(() => {
    if (!on) return;
    const { ctx, out } = audio.current!;
    const loop = (start: number) => {
      playNotes(ctx, out, LEAD, "triangle", start, EIGHTH);
      playNotes(ctx, out, BASS, "sine", start, EIGHTH);
      timer.current = window.setTimeout(() => loop(start + LOOP), (start + LOOP - ctx.currentTime - 0.5) * 1000);
    };
    loop(ctx.currentTime + 0.05);
    const onVisibility = () => (document.hidden ? ctx.suspend() : ctx.resume());
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearTimeout(timer.current);
      stopAudio();
    };
  }, [on]);

  const label = on ? "Stop the music" : "Play some music";
  return (
    <button type="button" onClick={() => {
        if (!on) audio.current = startAudio();
        setOn(!on);
      }} aria-label={label} aria-pressed={on} data-tone="rose" className="press bgm tip-host size-10 [--icon:1.1rem]">
      <span className="press-face">{on ? <VolumeX aria-hidden /> : <Music aria-hidden />}</span>
      <span aria-hidden className="tip" data-align="start">
        {label}
      </span>
    </button>
  );
};
