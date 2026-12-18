import { describe, expect, it } from "vitest";

import { TRACKS } from "./tracks";

describe("RO-style playlist tracks", () => {
  it("provides at least 4 distinct tracks where every voice matches the track step count", () => {
    expect(TRACKS.length).toBeGreaterThanOrEqual(4);
    for (const track of TRACKS) {
      for (const voice of track.voices) {
        const total = voice.notes.reduce((sum, [, units]) => sum + units, 0);
        expect({ track: track.title, instrument: voice.instrument, total }).toEqual({
          track: track.title,
          instrument: voice.instrument,
          total: track.steps,
        });
      }
    }
  });
});
