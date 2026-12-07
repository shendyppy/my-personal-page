import { describe, expect, it } from "vitest";

import { latLonToVector, subsolarPoint } from "./globe";

describe("globe", () => {
  it("puts the Sun over Greenwich at noon UTC and over the date line at midnight", () => {
    expect(subsolarPoint(new Date("2026-03-20T12:00:00Z")).lon).toBeCloseTo(0);
    expect(Math.abs(subsolarPoint(new Date("2026-03-20T00:00:00Z")).lon)).toBeCloseTo(180);
    expect(subsolarPoint(new Date("2026-03-20T05:00:00Z")).lon).toBeCloseTo(105);
  });

  it("follows the seasons", () => {
    expect(subsolarPoint(new Date("2026-06-21T12:00:00Z")).lat).toBeCloseTo(23.4, 0);
    expect(subsolarPoint(new Date("2026-12-21T12:00:00Z")).lat).toBeCloseTo(-23.4, 0);
  });

  it("maps longitude 0 to the middle of the texture, facing +x", () => {
    const v = latLonToVector(0, 0);
    expect([v.x, v.y, v.z].map((n) => Math.round(n))).toEqual([1, 0, 0]);
  });
});
