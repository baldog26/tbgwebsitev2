import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
// @ts-expect-error plain ESM script without types
import { buildTokens, readSources } from "../scripts/export-tokens.mjs";

describe("Figma tokens", () => {
  it("design/tokens.json matches tokens.css (run `npm run tokens` after changing tokens)", () => {
    const onDisk = JSON.parse(readFileSync("design/tokens.json", "utf8"));
    expect(onDisk).toEqual(buildTokens(...readSources()));
  });
});
