import { describe, it, expect } from "vitest";
import { tileNameClass } from "./tile-name-class";

describe("tileNameClass", () => {
  it("shrinks as the name gets longer, never below 9px, and never clamps", () => {
    expect(tileNameClass("Coke")).toContain("text-xs");
    expect(tileNameClass("Side Dishes (Tteokbokki )")).toContain("text-[11px]");
    expect(tileNameClass("Side Dishes (Stir Fried Fishcake Special)")).toContain("text-[10px]");
    expect(tileNameClass("x".repeat(80))).toContain("text-[9px]");
    expect(tileNameClass("x".repeat(80))).not.toContain("line-clamp");
  });
});
