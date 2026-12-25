import { describe, expect, it } from "vitest";
import {
  buildRouteScrollKey,
  classifyRouteTransition,
  HEADER_CLEARANCE_PX,
  isDarkOpeningRoute,
  resolveTargetScrollY,
} from "../src/features/motion/scrollManager";

describe("route scroll manager helpers", () => {
  it("classifies initial mount, forward routes, hashes, query updates, and popstate accurately", () => {
    expect(
      classifyRouteTransition(null, { pathname: "/", search: "", hash: "" }, false)
    ).toBe("initial");

    expect(
      classifyRouteTransition(
        { pathname: "/", search: "", hash: "" },
        { pathname: "/studio", search: "", hash: "" },
        false
      )
    ).toBe("forward-route");

    expect(
      classifyRouteTransition(
        { pathname: "/studio", search: "", hash: "" },
        { pathname: "/services", search: "", hash: "#spatial-experiences" },
        false
      )
    ).toBe("forward-route-with-hash");

    expect(
      classifyRouteTransition(
        { pathname: "/designs", search: "", hash: "" },
        { pathname: "/designs", search: "?collection=living-rooms", hash: "" },
        false
      )
    ).toBe("query-only");

    expect(
      classifyRouteTransition(
        { pathname: "/services", search: "", hash: "" },
        { pathname: "/services", search: "", hash: "#material-atelier" },
        false
      )
    ).toBe("hash-only");

    expect(
      classifyRouteTransition(
        { pathname: "/contact", search: "", hash: "" },
        { pathname: "/studio", search: "", hash: "" },
        true
      )
    ).toBe("popstate");
  });

  it("builds stable scroll restoration keys and resolves safe offsets", () => {
    expect(buildRouteScrollKey("/designs", "?collection=kitchens")).toBe(
      "/designs?collection=kitchens"
    );

    const saved = new Map<string, number>([
      ["/", 1840.4],
      ["/studio", -120],
    ]);

    expect(resolveTargetScrollY(saved, "/", 0)).toBe(1840);
    expect(resolveTargetScrollY(saved, "/studio", 300)).toBe(300);
    expect(resolveTargetScrollY(saved, "/missing", Number.NaN)).toBe(0);
    expect(HEADER_CLEARANCE_PX).toBeGreaterThanOrEqual(80);
  });

  it("maps dark-opening routes to ink curtain tone and light routes to ivory", () => {
    expect(isDarkOpeningRoute("/")).toBe(true);
    expect(isDarkOpeningRoute("/living-studio")).toBe(true);
    expect(isDarkOpeningRoute("/studio")).toBe(false);
    expect(isDarkOpeningRoute("/contact")).toBe(false);
    expect(isDarkOpeningRoute("/services")).toBe(false);
  });
});
