import { describe, expect, it } from "vitest";
import {
  isHardForced,
  isSoftActive,
  rateAfterMisses,
  SAMPLE_POLICY,
} from "./pity";

describe("pity phases", () => {
  it("tracks soft and hard boundaries on SAMPLE_POLICY", () => {
    expect(isSoftActive(SAMPLE_POLICY, 9)).toBe(false);
    expect(isSoftActive(SAMPLE_POLICY, 10)).toBe(true);
    expect(isSoftActive(SAMPLE_POLICY, 39)).toBe(true);
    expect(isHardForced(SAMPLE_POLICY, 39)).toBe(false);
    expect(isHardForced(SAMPLE_POLICY, 40)).toBe(true);
    expect(rateAfterMisses(SAMPLE_POLICY, 40)).toBe(1);
  });
});
