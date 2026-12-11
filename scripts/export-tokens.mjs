#!/usr/bin/env node
/**
 * Writes design/tokens.json (Tokens Studio for Figma format) from src/design-system/tokens.css,
 * so Figma variables always match the site. Run: npm run tokens
 *
 * Sets: "core" (raw palette, radius, fonts, type scale) and one set per tone ("tone/dark", ...).
 * Tone tokens alias core colors ({color.clay.500}); color-mix() values are resolved to hex.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const block = (css, selectorRe) => {
  const m = css.match(selectorRe);
  if (!m) throw new Error(`block not found: ${selectorRe}`);
  const start = css.indexOf("{", m.index) + 1;
  return css.slice(start, css.indexOf("}", start));
};
const decls = (body) =>
  Object.fromEntries([...body.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/--([\w-]+):\s*([^;]+);/g)].map((d) => [d[1], d[2].trim()]));

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (rgb) => "#" + rgb.map((c) => Math.round(c).toString(16).padStart(2, "0")).join("");

export function buildTokens(css, primitivesSrc) {
  const theme = decls(block(css, /@theme\s*\{/));
  const palette = Object.fromEntries(Object.entries(theme).filter(([k, v]) => k.startsWith("color-") && v.startsWith("#")));

  const resolveColor = (v) => {
    const ref = v.match(/^var\(--color-([\w-]+)\)$/);
    if (ref && palette[`color-${ref[1]}`]) return palette[`color-${ref[1]}`];
    const mix = v.match(/^color-mix\(in srgb,\s*(.+?)\s+(\d+)%,\s*(.+)\)$/);
    if (mix) {
      const a = hex(resolveColor(mix[1])), b = hex(resolveColor(mix[3] === "black" ? "#000000" : mix[3])), p = Number(mix[2]) / 100;
      return toHex(a.map((c, i) => c * p + b[i] * (1 - p)));
    }
    if (/^#[0-9a-f]{6}$/i.test(v)) return v.toLowerCase();
    throw new Error(`unresolved color: ${v}`);
  };
  const alias = (v) => {
    const ref = v.match(/^var\(--color-([a-z]+)-(\d+)\)$/);
    return ref ? `{color.${ref[1]}.${ref[2]}}` : resolveColor(v);
  };

  const core = { color: {}, borderRadius: {}, fontFamilies: {}, fontSizes: {}, lineHeights: {}, letterSpacing: {} };
  for (const [k, v] of Object.entries(palette)) {
    const [, family, step] = k.match(/^color-([a-z]+)-(\d+)$/) ?? [];
    if (!family) continue;
    (core.color[family] ??= {})[step] = { value: v.toLowerCase(), type: "color" };
  }
  for (const [k, v] of Object.entries(theme)) if (k.startsWith("radius-")) core.borderRadius[k.slice(7)] = { value: v, type: "borderRadius" };
  core.fontFamilies.display = { value: "Fraunces", type: "fontFamilies" };
  core.fontFamilies.text = { value: "Inter", type: "fontFamilies" };
  core.letterSpacing.eyebrow = { value: theme["text-eyebrow--letter-spacing"], type: "letterSpacing" };
  core.fontSizes.eyebrow = { value: theme["text-eyebrow"], type: "fontSizes" };

  // Heading scale from the Heading primitive: mobile and desktop sizes per level.
  const scale = primitivesSrc.match(/const headingSize = \{([\s\S]*?)\} as const/)[1];
  for (const [, name, cls] of scale.matchAll(/(\w+):\s*"([^"]+)"/g)) {
    const sizes = [...cls.matchAll(/text-\[([\d.]+rem)\]/g)].map((m) => m[1]);
    const lh = cls.match(/leading-\[([\d.]+)\]/)?.[1];
    if (sizes[0]) core.fontSizes[`${name}-mobile`] = { value: sizes[0], type: "fontSizes" };
    if (sizes[1]) core.fontSizes[`${name}-desktop`] = { value: sizes[1], type: "fontSizes" };
    if (lh) core.lineHeights[name] = { value: lh, type: "lineHeights" };
  }

  const names = ["bg", "surface", "fg", "muted", "line", "primary", "primary-fill", "on-primary", "accent"];
  const base = decls(block(css, /:root,\s*\[data-tone="dark"\]\s*\{/));
  const tones = { dark: base };
  for (const t of ["dark-alt", "light", "tint", "accent"]) tones[t] = { ...base, ...decls(block(css, new RegExp(`\\[data-tone="${t}"\\]\\s*\\{`))) };

  const out = { core };
  for (const [t, vars] of Object.entries(tones)) {
    out[`tone/${t}`] = Object.fromEntries(names.map((n) => [n, { value: alias(vars[`tone-${n}`]), type: "color" }]));
  }
  out.$themes = Object.keys(tones).map((t) => ({ id: t, name: `Tone: ${t}`, selectedTokenSets: { core: "source", [`tone/${t}`]: "enabled" } }));
  out.$metadata = { tokenSetOrder: ["core", ...Object.keys(tones).map((t) => `tone/${t}`)] };
  return out;
}

export function readSources() {
  return [readFileSync(resolve(root, "src/design-system/tokens.css"), "utf8"), readFileSync(resolve(root, "src/design-system/primitives/index.tsx"), "utf8")];
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const file = resolve(root, "design/tokens.json");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(buildTokens(...readSources()), null, 2) + "\n");
  console.log(`Wrote ${file}`);
}
