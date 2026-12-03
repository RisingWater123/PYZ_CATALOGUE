import { describe, expect, it } from "vitest";
import robots from "./robots";

describe("robots route", () => {
  it("allows public indexing and blocks the administrator interface", () => {
    expect(robots()).toEqual({
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: "/admin",
      },
    });
  });
});
