/* The site's only sound: the opt-in music loop (MusicToggle) and the red button's cues, all synthesised with Web
   Audio, so there is no file and nothing licensed. While the music is off there is no context and every cue is
   silent. */

/** [MIDI number, length in steps]. */
export type Note = [number, number];

let live: { ctx: AudioContext; out: GainNode } | null = null;

/** Call inside the click that turns the music on: iOS only lets a context play when it starts in a user gesture. */
export function startAudio() {
  // iOS mutes Web Audio under the ringer switch unless the page asks for media playback (Safari 16.4+).
  const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
  if (session) session.type = "playback";
  const ctx = new AudioContext();
  ctx.resume();
  const out = ctx.createGain();
  out.gain.value = 0.06;
  out.connect(ctx.destination);
  live = { ctx, out };
  return live;
}

export function stopAudio() {
  live?.ctx.close();
  live = null;
}

/** Plays the notes one after another from `start`, each `step` seconds per unit of length. */
export function playNotes(ctx: AudioContext, out: AudioNode, notes: Note[], type: OscillatorType, start: number, step: number) {
  let at = start;
  for (const [midi, units] of notes) {
    const length = units * step;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(1, at + 0.02);
    env.gain.exponentialRampToValueAtTime(0.001, at + length * 0.95);
    osc.connect(env).connect(out);
    osc.start(at);
    osc.stop(at + length);
    at += length;
  }
}

/** The red button's cues: a blip on press, a rising ding when the run is done. Silent unless the music is on. */
export const CUES = { press: [[81, 1]], done: [[74, 1], [81, 1], [86, 3]] } satisfies Record<string, Note[]>;

export function cue(notes: Note[]) {
  if (live) playNotes(live.ctx, live.out, notes, "triangle", live.ctx.currentTime + 0.01, 0.09);
}
