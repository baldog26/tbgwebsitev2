# Getting the design system into Figma

The site's code is the source of truth. These two pieces bring it into Figma so colors and components can be edited there.

## 1. Colors, type and radius as Figma variables

`design/tokens.json` is generated from `src/design-system/tokens.css`. It is in Tokens Studio format.

1. In Figma, install the free **Tokens Studio for Figma** plugin.
2. Open it and choose **Load from file**, then pick `design/tokens.json`. (Or connect it to this GitHub repo and point it at that file, so it stays in sync.)
3. Open **Themes** and pick a tone (Dark, Light, Tint, Accent). Use **Export to Figma** to create Figma variables.

Token sets:

- **core**: the raw palette (ink, sand, clay, moss), radius, fonts, heading sizes.
- **tone/dark, tone/dark-alt, tone/light, tone/tint, tone/accent**: the nine semantic colors every component uses (bg, surface, fg, muted, line, primary, primary-fill, on-primary, accent). Change a tone here and every component on that tone follows.

After changing `tokens.css`, run `npm run tokens`. A test fails if the JSON is out of date.

## 2. Components as editable Figma layers

`/design-system` renders every token and component in every tone, from the real components. It is not indexed and is not in the sitemap.

1. In Figma, install the **html.to.design** plugin.
2. Paste the page URL, for example `https://thebaldogarza.com/design-system` (or a Vercel preview URL), and import at 1280 wide and again at 390 wide.
3. Turn the imported blocks into Figma components as needed.

## Going the other way

Figma edits don't flow back into the site on their own. Change the token in `tokens.css` (or ask Claude to), run `npm run tokens`, and the site and Figma match again. With the Figma connector enabled in Claude, Claude can read a Figma file directly and apply the change.
