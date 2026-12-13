---
version: alpha
name: scoutbin
description: Monochrome, editorial and technical. Small fixed radii, real output, nothing that moves without a reason.
colors:
  light:
    bg: "#F5F4F0"
    surface: "#ECEBE6"
    surface-hover: "#E4E3DE"
    border: "#DCDBD5"
    border-strong: "#838488"
    text: "#111214"
    text-muted: "#55565A"
  dark:
    bg: "#111214"
    surface: "#1A1B1E"
    surface-hover: "#222327"
    border: "#2A2B2F"
    border-strong: "#6E6F73"
    text: "#F5F4F0"
    text-muted: "#A1A19C"
typography:
  display:
    fontFamily: Gloock
    fontSize: 3.815rem
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.005em
  h1:
    fontFamily: Gloock
    fontSize: 2.441rem
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: 0em
  h2:
    fontFamily: IBM Plex Sans
    fontSize: 1.563rem
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.01em
  h3:
    fontFamily: IBM Plex Sans
    fontSize: 1.25rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.005em
  body:
    fontFamily: IBM Plex Sans
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  small:
    fontFamily: IBM Plex Sans
    fontSize: 0.8125rem
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0.005em
  label:
    fontFamily: IBM Plex Sans
    fontSize: 0.8125rem
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: 0.005em
  code:
    fontFamily: IBM Plex Mono
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
rounded:
  none: 0px
  sm: 2px
  md: 3px
  lg: 4px
spacing:
  "1": 0.25rem
  "2": 0.5rem
  "3": 0.75rem
  "4": 1rem
  "6": 1.5rem
  "8": 2rem
  "12": 3rem
  "16": 4rem
  "24": 6rem
  "32": 8rem
  measure: 42rem
  container: 72rem
  header: 3.5rem
motion:
  press:
    duration: 100ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  state-change:
    duration: 150ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  morph:
    duration: 350ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
components:
  button-primary:
    backgroundColor: "{colors.light.text}"
    textColor: "{colors.light.bg}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 2.5rem
    padding: 0 1rem
  button-primary-hover:
    backgroundColor: "{colors.light.text-muted}"
  button-secondary:
    backgroundColor: transparent
    textColor: "{colors.light.text}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 2.5rem
    padding: 0 1rem
  button-secondary-hover:
    backgroundColor: "{colors.light.surface-hover}"
  tool-card:
    backgroundColor: "{colors.light.bg}"
    textColor: "{colors.light.text}"
    rounded: "{rounded.lg}"
    padding: 1.5rem
  tool-card-hover:
    backgroundColor: "{colors.light.surface-hover}"
  code-block:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.text}"
    typography: "{typography.code}"
    rounded: "{rounded.md}"
    padding: 1rem 1.25rem
  code-inline:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.text}"
    rounded: "{rounded.sm}"
    padding: 0.1em 0.3em
  callout:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.text}"
    rounded: "{rounded.sm}"
    padding: 1rem 1.25rem
  version-badge:
    rounded: "{rounded.sm}"
  header:
    backgroundColor: "{colors.light.bg}"
    height: "{spacing.header}"
---

# scoutbin design system

The design system for scoutbin.dev. The YAML front matter holds the tokens and is normative. The prose explains how to use them. The file follows the [DESIGN.md format](https://github.com/google-labs-code/design.md).

## Overview

scoutbin makes command-line tools that turn code, logs and system behaviour into plain facts. The site should feel the same way: quiet, exact and easy to trust. It is a printed page more than an app.

Principles:

- **Neutral only.** Two poles, dark and light, with a few neutral steps between them. No accent colour.
- **Facts over decoration.** Show real commands and real output. Every element must carry information or structure.
- **One round form.** The split-circle mark is the only circle on the site. Everything else uses the small fixed radii of the `rounded` scale. Nothing is pill-shaped or circular.
- **Still by default.** Motion only confirms an action the reader took.
- **Built to last.** Use system features and a few self-hosted fonts. No trends that date the site.

Audience: developers reading on a laptop or phone, often in a dark editor theme. Light and dark themes are equal; neither is an afterthought.

### Theming

Every colour role exists in both `light` and `dark` with the same name. Components reference roles, not modes. The `light` values in component tokens are placeholders; at runtime each role resolves to the active mode. Map tokens to Tailwind theme variables, which generate the utilities: `colors.light.text-muted` and `colors.dark.text-muted` both become `--color-text-muted`, declared once as `light-dark(...)` so the active `color-scheme` picks the value. `spacing.N` is N x `--spacing` (`0.25rem`), so `p-4` is `1rem`. Named spacing becomes `--spacing-header`, the measure and site width become `--container-measure` and `--container-site`, and `rounded.md` becomes `--radius-md`.

The theme follows `prefers-color-scheme`. A toggle in the header (system, light, dark) can override it, stored in `localStorage` and applied by an inline script in `<head>` before first paint. Theme changes never animate.

## Colors

Neutral scale only. The two poles (`#111214` and `#F5F4F0`) come from the logo and are never replaced by `#000` or `#fff`.

| Role            | Use                                                     | Contrast (light / dark)                       |
| --------------- | ------------------------------------------------------- | --------------------------------------------- |
| `bg`            | Page background                                         | -                                             |
| `surface`       | Code, inline code, callouts                             | -                                             |
| `surface-hover` | Hover fill on interactive surfaces                      | -                                             |
| `border`        | Hairlines that separate areas. Decorative only          | 1.26 / 1.33 on `bg`                           |
| `border-strong` | Control outlines, table header rule                     | 3.39 / 3.73 on `bg`, 3.13 / 3.43 on `surface` |
| `text`          | Body text, headings, links, primary button fill         | 17.0 / 17.0 on `bg`, 15.7 / 15.7 on `surface` |
| `text-muted`    | Secondary text, terminal output, comments, inactive nav | 6.66 / 7.22 on `bg`, 6.14 / 6.64 on `surface` |

Rules:

- Two text levels only: `text` and `text-muted`. There is no third, lighter grey. Disabled controls use `text-muted` with `cursor: not-allowed`.
- `border-strong` meets 3:1 on `bg` and `surface` but not on `surface-hover` (2.91 in light). A control that fills with `surface-hover` must switch its border to `text`.
- Focus ring: 2px solid `text` with a 2px offset. The offset leaves a `bg` gap so the ring reads on any surface.
- Selection: `text` background with `bg` text, a plain inversion.

## Typography

Three families, each with a single job.

| Family        | Role                           | Weights         |
| ------------- | ------------------------------ | --------------- |
| Gloock        | Display and the page `h1` only | 400             |
| IBM Plex Sans | Body, UI, `h2`, `h3`           | 400, 600        |
| IBM Plex Mono | Code, commands, tool names     | 400, 400 italic |

All three are under the SIL Open Font License. Self-host them as subsetted Latin `woff2` with `font-display: swap`. Preload only Plex Sans 400 and Gloock. Keep the total under about 120 KB. Give the fallback stacks (`Georgia`, `system-ui`, `ui-monospace`) `size-adjust` and `ascent-override` so text does not jump when fonts load.

The wordmark is set in outlines and its source font is not recorded. Gloock is the closest known match. Before shipping, set "scoutbin" in Gloock and overlay it on the logo SVG. If it does not match, use the face that does.

The serif is for `display` and one `h1` per page, nowhere else. Never below 2rem, never in body text, UI or italics. Docs page titles are the lowercase tool name (`pin`, `review`), which echoes the wordmark.

Scale (ratio 1.25):

| Token            | Size                                    | Use                                            |
| ---------------- | --------------------------------------- | ---------------------------------------------- |
| `display`        | `clamp(2.5rem, 1.5rem + 4vw, 3.815rem)` | Landing hero                                   |
| `h1`             | `clamp(2rem, 1.6rem + 1.6vw, 2.441rem)` | Docs page title                                |
| `h2`             | 1.563rem                                | Sections                                       |
| `h3`             | 1.25rem                                 | Subsections                                    |
| `body`           | 1rem                                    | Prose                                          |
| `small`, `label` | 0.8125rem                               | Meta, table headers, footer, buttons (`label`) |
| `code`           | 0.875rem, inline 0.875em                | All code                                       |

Token sizes are the maximums; the two serif sizes scale fluidly with the `clamp()` values above.

- Headings stop at `h3`. A page that needs `h4` should be split.
- Measure: prose is capped at `spacing.measure` (42rem, about 68ch).
- Use `font-variant-numeric: tabular-nums` wherever numbers align (tables, versions, sizes).
- Sentence case everywhere. No uppercase eyebrows, no letter-spaced labels.

## Layout

Spacing follows a 0.25rem (4px) base. Token `n` equals `n × 0.25rem`: `spacing.4` is 1rem, `spacing.24` is 6rem. Use only the listed steps. Spacing is in rem so it grows with the reader's font size.

- Landing page: a single column inside `spacing.container` (72rem). Gutters are `spacing.6`, `spacing.4` below 640px. Sections are `spacing.24` to `spacing.32` apart.
- Docs pages: sidebar (15rem), content (`minmax(0, 42rem)`), and an on-page table of contents (12rem) shown only at 1280px and wider. Below 960px the sidebar collapses. Blocks inside docs are `spacing.6` to `spacing.8` apart.
- Breakpoints: 640px, 768px, 960px, 1280px.
- The mark divides a circle into a narrow left part and a wide right part, close to 1:2. Use that proportion where two columns of free width sit side by side: a label column to content, tool name to description. The docs sidebar keeps its fixed width.
- Code blocks and tables stay in the content column and scroll horizontally instead of wrapping.

## Elevation & Depth

The site is flat. Depth comes from 1px `border` hairlines and the step from `bg` to `surface`. No `box-shadow`, no blur, no `backdrop-filter`. The only overlay is an optional search `<dialog>` with a `border-strong` frame.

## Shapes

- Radius comes from the `rounded` scale only:
  - `rounded.none`: header, footer, hairline rules, tables, library list and definition list rows and the 2px active-item bar, which keeps square ends.
  - `rounded.sm` (2px): inline code, version badge, tabs (hover and selected fill), skip link, callout.
  - `rounded.md` (3px): buttons (primary, secondary, Copy), code block and terminal, install command block, inputs.
  - `rounded.lg` (4px): tool card, dialogs.
- A child's radius is never larger than its parent's. The Copy button and the command block are separate boxes and each keep their own radius. The focus ring follows the radius of its element, so it has no token.
- The mark is the only circle on the site. It is an SVG path, never built with `border-radius`, and never repeated as decoration.
- Borders are 1px. 2px is reserved for emphasis: the current item, link hover, the callout edge and the focus ring.
- The vertical cut in the mark is the second motif: the active item in the sidebar and in tabs gets a 2px vertical bar set off by a small gap, like the gap in the mark.
- Tools have no icons. A tool is identified by its name set in mono.

## Motion & Micro-interaction

Motion confirms an action. It never decorates.

| Interaction                  | Token                 | Effect                         |
| ---------------------------- | --------------------- | ------------------------------ |
| Hover on links, nav, buttons | -                     | Instant, no transition         |
| Button press                 | `motion.press`        | `scale(0.97)`                  |
| Copy confirmation            | `motion.state-change` | Opacity crossfade of the label |
| Tool card to tool page       | `motion.morph`        | Card becomes the page intro, the mono name becomes the serif `h1`; reverses on back |
| Theme change                 | -                     | Instant                        |

- Animate only `transform` and `opacity`. Never use `transition: all`.
- Under `prefers-reduced-motion: reduce`, drop every scale and translate and keep the opacity fades.
- Put hover styles behind `@media (hover: hover) and (pointer: fine)`.
- The card to page morph is a cross-document view transition (`@view-transition`), with no script. Browsers without support navigate normally. Transition names are set only under `motion-safe`, so reduced motion keeps the default crossfade. Names are literal classes, because the CSP blocks inline styles.
- Never animate the logo, page load, scroll position (reveals, parallax), numbers or terminal text (no typing effects).

## Voice & Content Strategy

The copy reads like the tool READMEs: plain, specific and calm.

- State what a tool does and what it does not do. "review has no model and no scores" is better than a claim of quality.
- No hype or filler: no "blazing", "effortless", "AI-powered", "seamless", "next-generation".
- Short sentences. Active voice. Sentence-case headings.
- Tool names are always lowercase, including at the start of a sentence: `explore`, `digest`, `pin`, `review`. Libraries are `spine` and `syntax`. Tool names are set in mono everywhere except the docs page `h1`, which is the only place a tool name appears in the serif.
- No tool is ever called `scout`. The initiative is scoutbin.
- Commands are verbatim and runnable. Output samples are captured from a real run and never invented or edited for effect.
- Version strings use `vX.Y.Z`. Pre-1.0 status is stated plainly.
- Links say where they go ("pin on GitHub"), never "click here".

## Components

Only the components listed here exist. Build a new one only from existing tokens, then add it to this section.

**Header.** `spacing.header` tall with a `border` bottom hairline. The logo is an inline SVG, 22 to 24px tall, on the left. The nav is on the right: Tools, Docs, GitHub and the theme toggle. The current page gets `aria-current="page"` and a 2px underline. From 960px the header is sticky (`top: 0`, solid `bg`, above the content); below that it scrolls away. `html` gets `scroll-padding-top: calc(var(--spacing-header) + var(--spacing) * 4)` from 960px, so anchor links do not land under the header. Scroll offset is set only there, never on headings.

**Theme toggle.** One `<button>` that cycles system, light, dark. Its visible text names the current state: "Theme: System", "Theme: Light" or "Theme: Dark". CSS picks the label from `data-theme` on `<html>`, so the stored choice shows on first paint. Below 640px only the state is visible; "Theme: " stays in the accessible name. The button ships `hidden` and the script reveals it, so it never shows without JavaScript. Each change is announced through a polite live region. No separate `aria-label`.

**Links.** Prose links are always underlined: `text` colour, `text-decoration-thickness: 1px`, `text-underline-offset: 0.2em`, 2px thick on hover. Nav and sidebar links have no underline at rest. External links get a trailing `↗` with `aria-hidden="true"`.

**Buttons.** Two variants. Primary: `text` fill and `bg` label; on hover the fill becomes `text-muted`. Secondary: transparent with a 1px `border-strong` outline; on hover it fills with `surface-hover` and the border switches to `text`. Both use `typography.label`, are 2.5rem tall and have a touch target of at least 44px. At most one primary button per view. Icon-only buttons need an `aria-label`.

**Code block.** `surface` background, 1px `border`, `typography.code`, `overflow-x: auto`, `tab-size: 4`. An optional filename bar sits above it in `small`, `text-muted`. Highlighting uses two tones: code in `text`, comments in `text-muted` italic, punctuation in `text-muted`.

**Inline code.** Mono at 0.875em on `surface`, no border. Inside a link it keeps the link underline.

**Terminal sample.** Styled like a code block and labelled "Terminal". The `$ ` prompt is added with CSS `::before` and `user-select: none`, so it is never copied. Commands are `text` and output is `text-muted`. No fake window chrome.

**Install snippet.** Shows one command at a time. Two small tablists sit under the section heading: the tool (mono names) and the channel (Homebrew, Script, PowerShell, npm, Chocolatey). Below them is a single row with the copyable one-line command and a copy button. A tool that lacks the selected channel shows "not on <channel>" in `text-muted`. On the Script and PowerShell channels a "Read the script first" link to the script source sits under the row, so it can be read before it is piped into a shell. A `small` line under that links to the selected tool's GitHub Releases. Every tool and channel combination is prerendered as a hidden panel; the default is the first tool and Homebrew, so it works without JavaScript. Both tablists use `role="tablist"` with roving tabindex and arrow-key navigation, and each choice is remembered in `localStorage` (`install-tool`, `install-channel`). The first tab has no inline-start padding, so it aligns with the content edge. The copy button sits at the right with a visible label: "Copy", then "Copied" for 2 seconds. It copies the command only. If the Clipboard API fails, the command text is selected, the label shows "Selected" and "Copy failed, command selected" is announced. Announcements go through one polite live region shared by all panels, because live regions inside hidden panels are announced unreliably.

**Tool list.** One block per tool in a grid of up to two columns, one column below 768px. Each block (`tool-card`) has a 1px `border` and holds the tool name in mono 400 at `h3` size, a one-line factual description and two or three lines of real output. The tool name is the only link, to the tool page; it covers the whole block with a stretched `::after`. The terminal output sits above the link so it stays selectable and scrollable. On hover the block fills with `surface-hover`, except while the pointer is over the terminal, which does not click through. On keyboard focus the focus ring is drawn around the whole block with `:has(a:focus-visible)`. `spine` and `syntax` appear separately as libraries, in a plain list that shares its row styles with the definition list.

**Tool page.** One per tool at `/<name>`, reached from its tool card. The intro block is `measure` wide and holds the same parts as the card: the tool name as the page `h1` in the serif, the version badge and stars, the description and the terminal sample. Below it a primary "Install" button to the install section and a secondary "<name> on GitHub" button. Then an `h2` "Where it fits" with the stage in 600 and its sentence, and an `h2` "Install" with the install snippet for that tool only; its tool tablist is hidden. The intro block and the name carry the view transition names that match the card.

**Definition list.** Used on the home page to show where each tool fits in the development lifecycle. One row per stage, in order of position, with no numbers, arrows, connectors or icons. Each row has a `border` hairline below it, the list has a `border` hairline on top, and rows have `space-4` block padding with `space-6` between columns and `rounded.none`. From 640px the term and the description sit in two columns at 1:2; below 640px they stack. The term is body text at weight 600. The description holds the tool name (mono, an internal link to its tool block), one `text-muted` sentence and the tool's sample command as inline code. Rows share their styles with the library list.

**Docs sidebar.** Sticky, with its own scroll. Group headings are the tool name in `label`. Items are `text-muted` at rest. The current item is `text` 600 with the gapped vertical bar. Below 960px it becomes `<details><summary>Contents</summary>` at the top of the content, without JavaScript.

**Callout.** Two types: Note and Warning. `surface` background, 2px `text` left edge and a visible label in `label` style. No icons and no tints. At most one per screen.

**Table.** Full width of the content column inside a scroll container. Text is left-aligned and numbers are right-aligned with `tabular-nums`. The header row uses `label` over a `border-strong` rule. Rows are separated by a `border` hairline, with no zebra stripes. In option tables the first column is mono.

**Version badge.** Mono `small` text such as `v0.4.1`, 1px `border`, `rounded.sm`. Shows the latest stable release only. A tool with no stable release shows `pre-release` as muted `small` text, without a border.

**Error page.** Only 404 exists. A status line (`HTTP 404 Not Found`) in `small` mono, an `h1` in the page-title style, one sentence and a primary "Go to the home page" button. Below, an `h2` "Tools" with one row per tool in the library list style: the tool name (mono, link to its tool page) and its one-sentence fit in `text-muted`. The page is `noindex`.

**Footer.** `border` top hairline, `small` `text-muted`. Contains the mark at 20px or larger with `© <year> scoutbin` beside it (the build year), links to GitHub, privacy, terms and the licence. No tagline.

**Open Graph image.** 1200x630 PNG in `public/og`, one for the home page and one per tool page; other pages use the home image. Light scheme only: `bg` fill, the full logo at the top, then the title in Gloock (the headline on the home image, the tool name on tool images, with its one-line fit in `text-muted` Plex Sans), and the page address in Plex Mono under a 2px `border` rule. No other decoration. The images are rendered by `pnpm og` and committed; rerun it when a tool name, its fit or the headline changes.

**Favicon.** The mark alone. At 16px the gap blurs, so the favicon SVG widens the gap to at least 1.5px.

### Accessibility baseline

- WCAG 2.2 AA at minimum: 4.5:1 for text, 3:1 for controls and focus indicators. The palette above meets this when used as documented.
- Every interactive element is reachable and operable by keyboard and shows the focus ring. Never remove it.
- Code blocks and table wrappers that scroll horizontally get `tabindex="0"`, an accessible name and the focus ring, so keyboard users can scroll them. Make sure `overflow` does not clip the ring's offset.
- Use semantic HTML first: `<nav>`, `<main>`, `<details>`, `<dialog>`, real `<button>` and `<a>`. Add a skip link to the main content.
- Headings follow outline order with one `h1` per page. Every heading in the docs has an anchor link.
- Never use colour as the only signal.

## Do's and Don'ts

Do:

- Use the two poles and the neutral roles between them.
- Show real commands and real captured output.
- Keep prose links underlined and the focus ring visible.
- Check every new colour pair against the contrast table before using it.
- Keep light and dark themes in parity. Every role exists in both.

Don't:

- Add an accent colour, gradient, glow, shadow or blur.
- Use colour outside code samples, or as the only signal.
- Use the serif for anything except the logo, `display` and one `h1` per page.
- Use radii outside the `rounded` scale, pill or circular shapes, or repeat the circle as decoration.
- Use typing effects, fake window chrome, invented output or made-up benchmarks.
- Animate on load or on scroll, or animate the logo.
- Use uppercase eyebrows, section numbers or grid decoration.
- Use `#000`, `#fff` or a third grey text level.
- Write hype copy, or name anything `scout`.
