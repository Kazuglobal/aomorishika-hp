import { describe, expect, it } from "vitest";
import { leafLayout } from "./leafLayout";

describe("leafLayout", () => {
  it("defines multiple decorative positions", () => {
    expect(leafLayout.desktop.length).toBeGreaterThan(8);
    expect(leafLayout.mobile.length).toBeGreaterThan(4);
  });
});
