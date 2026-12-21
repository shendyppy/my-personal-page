"use client";

import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";

import { playNotes, startAudio, stopAudio } from "@/lib/sound";
import { TRACKS, trackDuration, trackStep } from "@/lib/tracks";

/**
 * Background music, on by default: browsers block audible autoplay, so the context starts suspended and the
 * first click, tap, or keypress resumes it (scheduling only begins once the context is actually running).
 * Plays a 4-track rotation of original RO-inspired town themes (never looping the same track twice in a row).
 * The card above the button (hover/focus) names the track and says how to stop it. Pauses while the tab is
 * hidden and keeps playing across pages.
 */
export const MusicToggle = () => {
  const [on, setOn] = useState(true);
  const [trackIndex, setTrackIndex] = useState(0);
  const schedTimer = useRef(0);
  const uiTimer = useRef(0);
  const audio = useRef<ReturnType<typeof startAudio>>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!on) return;
    if (!audio.current || audio.current.ctx.state === "closed") audio.current = startAudio();
    const { ctx, out } = audio.current!;
    let nextStart = ctx.currentTime + 0.05;
    let nextIdx = 0;

    const scheduleTrack = (idx: number, startAt: number) => {
      const track = TRACKS[idx];
      const step = trackStep(track);
      const dur = trackDuration(track);
      for (const voice of track.voices) {
        playNotes(ctx, out, voice.notes, voice.instrument, startAt, step);
      }

      const uiDelay = Math.max(0, (startAt - ctx.currentTime) * 1000);
      uiTimer.current = window.setTimeout(() => setTrackIndex(idx), uiDelay);

      nextStart = startAt + dur;
      nextIdx = (idx + 1) % TRACKS.length;
      const leadMs = Math.max(100, (nextStart - ctx.currentTime - 0.6) * 1000);
      schedTimer.current = window.setTimeout(
        () => scheduleTrack(nextIdx, nextStart),
        leadMs,
      );
    };

    // Autoplay rules keep a fresh context suspended until a gesture, so schedule only once it runs;
    // the first interaction anywhere on the page resumes it. `Promise.resolve` guards older Safari,
    // whose `resume()` returns nothing instead of a promise.
    let started = false;
    // Only these events count as a user activation on mobile (touchstart, pointerdown and wheel do not).
    const GESTURES = ["pointerup", "touchend", "click", "keydown"] as const;
    const unlisten = () => {
      for (const e of GESTURES) window.removeEventListener(e, tryResume, true);
      ctx.onstatechange = null;
    };
    const begin = () => {
      if (started || ctx.state !== "running") return;
      started = true;
      setPlaying(true);
      unlisten();
      nextStart = ctx.currentTime + 0.05;
      scheduleTrack(0, nextStart);
    };
    const tryResume = () => {
      if (ctx.state === "closed") return;
      Promise.resolve(ctx.resume())
        .then(begin)
        .catch(() => begin());
    };
    for (const e of GESTURES) window.addEventListener(e, tryResume, true);
    ctx.onstatechange = () => {
      if (ctx.state === "running") begin();
    };
    tryResume();

    const onVisibility = () => {
      if (document.hidden) {
        window.clearTimeout(schedTimer.current);
        window.clearTimeout(uiTimer.current);
        ctx.suspend();
      } else if (!started) {
        tryResume();
      } else {
        ctx.resume();
        const leadMs = Math.max(50, (nextStart - ctx.currentTime - 0.6) * 1000);
        schedTimer.current = window.setTimeout(
          () => scheduleTrack(nextIdx, nextStart),
          leadMs,
        );
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      unlisten();
      setPlaying(false);
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearTimeout(schedTimer.current);
      window.clearTimeout(uiTimer.current);
      stopAudio();
    };
  }, [on]);

  const live = on && playing;
  const current = TRACKS[trackIndex];
  const label = live
    ? `Stop ${current.title} (${current.mood})`
    : "Play BGM · 4 RO-style town themes";

  return (
    <div className="bgm group">
      <div
        aria-hidden="true"
        className="bgm-tip pointer-events-none absolute bottom-[calc(100%+0.55rem)] left-0 flex w-max max-w-[9.5rem] items-center gap-2 rounded-2xl border border-line/60 bg-surface/80 px-2.5 py-1.5 text-[11px] leading-tight text-foreground shadow-sm backdrop-blur-sm"
      >
        <span
          aria-hidden="true"
          className={`bgm-eq inline-flex shrink-0 items-end gap-0.5 ${live ? "text-rose" : "text-muted-foreground"}`}
        >
          <span className="h-2 w-0.5 rounded-full bg-current" />
          <span className="h-3 w-0.5 rounded-full bg-current" />
          <span className="h-1.5 w-0.5 rounded-full bg-current" />
        </span>
        <span>
          <span className="block font-bold">
            {live ? `${trackIndex + 1}/${TRACKS.length} · ${current.title}` : "Play BGM"}
          </span>
          <span className="block text-muted-foreground">
            {live ? `${current.mood} · Click to stop` : "4 RO-style town themes"}
          </span>
        </span>
      </div>
      <button
        type="button"
        onClick={() => {
          // The page's first tap also unlocks the audio: if it lands on this button, start, don't stop.
          if (on && !playing) return;
          if (!on) {
            setTrackIndex(0);
            audio.current = startAudio();
          }
          setOn(!on);
        }}
        aria-label={label}
        aria-pressed={live}
        data-tone="rose"
        className="press bgm-btn size-12 [--icon:1.25rem]"
      >
        <span className="press-face">
          {live ? (
            <>
              <span aria-hidden className="bgm-eq inline-flex h-4 items-end gap-0.5 group-hover:hidden group-has-[:focus-visible]:hidden">
                <span className="h-3.5 w-1 rounded-full bg-current" />
                <span className="h-4 w-1 rounded-full bg-current" />
                <span className="h-2.5 w-1 rounded-full bg-current" />
              </span>
              <VolumeX aria-hidden className="hidden group-hover:block group-has-[:focus-visible]:block" />
            </>
          ) : (
            <Music aria-hidden />
          )}
        </span>
      </button>
    </div>
  );
};
