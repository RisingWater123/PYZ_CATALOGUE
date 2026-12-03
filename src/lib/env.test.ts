import { describe, expect, it } from "vitest";
import { readPublicEnvironment } from "./env";

describe("readPublicEnvironment", () => {
  it("allows Supabase configuration to remain unset during setup", () => {
    expect(readPublicEnvironment({})).toEqual({});
  });
  it("returns a normalized public URL and publishable key", () => {
    expect(
      readPublicEnvironment({
        NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "public-placeholder",
      }),
    ).toEqual({
      supabaseUrl: "https://example.supabase.co/",
      supabasePublishableKey: "public-placeholder",
    });
  });
  it("rejects partial configuration", () => {
    expect(() =>
      readPublicEnvironment({ NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co" }),
    ).toThrow("Set both public Supabase environment variables or leave both unset.");
  });
  it("rejects non-HTTPS public URLs outside localhost", () => {
    expect(() =>
      readPublicEnvironment({
        NEXT_PUBLIC_SUPABASE_URL: "http://example.supabase.co",
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "public-placeholder",
      }),
    ).toThrow("NEXT_PUBLIC_SUPABASE_URL must use HTTPS outside localhost.");
  });
});
