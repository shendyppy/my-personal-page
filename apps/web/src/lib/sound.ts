/* The site's only sound: the opt-in music playlist (MusicToggle) and the red button's cues, all synthesised with
   Web Audio, so there is no file and nothing licensed. While the music is off there is no context and every cue is
   silent. */

/** [MIDI number (or null for rest), length in steps]. */
export type Note = [number | null, number];
export type Instrument = "flute" | "bamboo" | "guitar" | "koto" | "celesta" | "pad" | "bass";

let live: { ctx: AudioContext; out: GainNode } | null = null;

/** Created on mount for the default-on music and inside the click that turns it back on: starts suspended until a gesture lets it run. */
export function startAudio() {
  // iOS mutes Web Audio under the ringer switch unless the page asks for media playback (Safari 16.4+).
  const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
  if (session) session.type = "playback";
  const ctx = new AudioContext();
  // Older Safari returns nothing here; `Promise.resolve` keeps both cases safe.
  Promise.resolve(ctx.resume()).catch(() => {});

  const out = ctx.createGain();
  out.gain.value = 0.14;

  // Warm lowpass master stage + subtle town-courtyard delay ambience.
  const warmth = ctx.createBiquadFilter();
  warmth.type = "lowpass";
  warmth.frequency.value = 3400;
  warmth.Q.value = 0.5;

  const delay = ctx.createDelay(0.5);
  delay.delayTime.value = 0.25;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.22;
  const wetFilter = ctx.createBiquadFilter();
  wetFilter.type = "lowpass";
  wetFilter.frequency.value = 1600;
  const wet = ctx.createGain();
  wet.gain.value = 0.28;

  out.connect(warmth);
  warmth.connect(ctx.destination);
  warmth.connect(delay);
  delay.connect(wetFilter);
  wetFilter.connect(feedback);
  feedback.connect(delay);
  wetFilter.connect(wet);
  wet.connect(ctx.destination);

  live = { ctx, out };
  return live;
}

export function stopAudio() {
  live?.ctx.close();
  live = null;
}

const freqOf = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

function spawnVoice(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  type: OscillatorType,
  gainValue: number,
  attack: number,
  sustainRatio: number,
  length: number,
  tail: number,
  start: number,
  vibrato?: number,
) {
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;

  if (vibrato && length >= 0.45) {
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 4.9;
    lfoGain.gain.setValueAtTime(0, start);
    lfoGain.gain.linearRampToValueAtTime(vibrato, start + Math.min(0.22, length * 0.35));
    lfo.connect(lfoGain).connect(osc.frequency);
    lfo.start(start);
    lfo.stop(tail + 0.02);
  }

  env.gain.setValueAtTime(0.0001, start);
  env.gain.linearRampToValueAtTime(gainValue, start + attack);
  if (sustainRatio > 0) {
    env.gain.setValueAtTime(gainValue * sustainRatio, Math.max(start + attack + 0.01, start + length * 0.72));
  }
  env.gain.exponentialRampToValueAtTime(0.0008, tail);

  osc.connect(env).connect(dest);
  osc.start(start);
  osc.stop(tail + 0.03);
}

/** Plays the notes one after another from `start`, each `step` seconds per unit of length. */
export function playNotes(
  ctx: AudioContext,
  out: AudioNode,
  notes: Note[],
  instrument: Instrument,
  start: number,
  step: number,
) {
  let at = start;
  for (const [midi, units] of notes) {
    const length = units * step;
    if (midi !== null) {
      const f = freqOf(midi);
      if (instrument === "guitar" || instrument === "koto") {
        // Dynamic lowpass pluck envelope gives a realistic nylon-string / koto timbre.
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.Q.value = instrument === "koto" ? 2.2 : 0.9;
        const startCutoff = instrument === "koto" ? 4200 : 2800;
        const endCutoff = instrument === "koto" ? 850 : 620;
        filter.frequency.setValueAtTime(startCutoff, at);
        filter.frequency.exponentialRampToValueAtTime(endCutoff, at + 0.18);
        filter.connect(out);

        const tail = Math.max(at + 0.18, at + length * (instrument === "koto" ? 1.5 : 1.45));
        spawnVoice(ctx, filter, f, "triangle", instrument === "koto" ? 0.24 : 0.22, 0.006, 0, length, tail, at);
        spawnVoice(ctx, filter, f, "sawtooth", instrument === "koto" ? 0.11 : 0.08, 0.004, 0, length, tail, at);
      } else if (instrument === "flute" || instrument === "bamboo") {
        const tail = Math.max(at + 0.1, at + length * 0.98);
        const attack = instrument === "bamboo" ? 0.055 : 0.04;
        spawnVoice(ctx, out, f, "triangle", 0.32, attack, 0.88, length, tail, at, 3.0);
        spawnVoice(ctx, out, f * 2, "sine", instrument === "bamboo" ? 0.06 : 0.08, attack, 0.75, length, tail, at, 3.0);
      } else if (instrument === "celesta") {
        const tail = Math.max(at + 0.35, at + length * 1.75);
        spawnVoice(ctx, out, f, "sine", 0.18, 0.004, 0, length, tail, at);
        spawnVoice(ctx, out, f * 2, "sine", 0.05, 0.003, 0, length, at + Math.min(0.45, length * 0.9), at);
      } else if (instrument === "pad") {
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 1250;
        filter.connect(out);
        const tail = Math.max(at + 0.25, at + length * 0.98);
        spawnVoice(ctx, filter, f * 0.997, "triangle", 0.11, 0.15, 0.85, length, tail, at);
        spawnVoice(ctx, filter, f * 1.003, "triangle", 0.11, 0.15, 0.85, length, tail, at);
      } else {
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 650;
        filter.connect(out);
        const tail = Math.max(at + 0.12, at + length * 0.95);
        spawnVoice(ctx, filter, f, "sine", 0.42, 0.02, 0.8, length, tail, at);
        spawnVoice(ctx, filter, f, "triangle", 0.12, 0.02, 0.7, length, tail, at);
      }
    }
    at += length;
  }
}

/** The red button's cues: a blip on press, a rising ding when the run is done. Silent unless the music is on. */
export const CUES = { press: [[81, 1]], done: [[74, 1], [81, 1], [86, 3]] } satisfies Record<string, Note[]>;

export function cue(notes: Note[]) {
  if (live) playNotes(live.ctx, live.out, notes, "celesta", live.ctx.currentTime + 0.01, 0.09);
}
