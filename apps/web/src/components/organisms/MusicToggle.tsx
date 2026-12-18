"use client";

import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";

import { playNotes, startAudio, stopAudio } from "@/lib/sound";
import { TRACKS, trackDuration, trackStep } from "@/lib/tracks";

/**
 * Background music, off until pressed. Plays a 4-track rotation of original RO-inspired town themes
 * (never looping the same track twice in a row). Hidden while idle or playing until hovered/focused,
 * when a soft white card above the button shows the track reference. Pauses while the tab is hidden
 * and keeps playing across pages.
 */
export const MusicToggle = () => {
  const [on, setOn] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const schedTimer = useRef(0);
  const uiTimer = useRef(0);
  const audio = useRef<ReturnType<typeof startAudio>>(null);

  useEffect(() => {
    if (!on) return;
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

    scheduleTrack(0, nextStart);

    const onVisibility = () => {
      if (document.hidden) {
        window.clearTimeout(schedTimer.current);
        window.clearTimeout(uiTimer.current);
        ctx.suspend();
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
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearTimeout(schedTimer.current);
      window.clearTimeout(uiTimer.current);
      stopAudio();
    };
  }, [on]);

  const current = TRACKS[trackIndex];
  const label = on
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
          className={`bgm-eq inline-flex shrink-0 items-end gap-0.5 ${on ? "text-rose" : "text-muted-foreground"}`}
        >
          <span className="h-2 w-0.5 rounded-full bg-current" />
          <span className="h-3 w-0.5 rounded-full bg-current" />
          <span className="h-1.5 w-0.5 rounded-full bg-current" />
        </span>
        <span>
          <span className="block font-bold">
            {on ? `${trackIndex + 1}/${TRACKS.length} · ${current.title}` : "Play BGM"}
          </span>
          <span className="block text-muted-foreground">
            {on ? `${current.mood} · Click to stop` : "4 RO-style town themes"}
          </span>
        </span>
      </div>
      <button
        type="button"
        onClick={() => {
          if (!on) {
            setTrackIndex(0);
            audio.current = startAudio();
          }
          setOn(!on);
        }}
        aria-label={label}
        aria-pressed={on}
        data-tone="rose"
        className="press bgm-btn size-10 [--icon:1.1rem]"
      >
        <span className="press-face">
          {on ? (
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
