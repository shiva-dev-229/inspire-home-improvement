# Inspire Home Improvement — Website

Marketing site for **Inspire Home Improvement**, a residential and commercial
exterior-care company in Brookfield, WI. Four trades, one call: seal coating,
lawn mowing, pressure washing, and pesticide spraying.

Built as a single static page with plain **HTML, CSS, and vanilla JavaScript**.
No frameworks, no build step, no dependencies to install.

## Running it

Any static file server works. Two easy options:

```sh
# VS Code: right-click index.html → "Open with Live Server"
# or from this folder:
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Opening `index.html` directly in a browser
also works (fonts and booking links need an internet connection).

## Project structure

```
index.html        All markup and content
styles.css        All styling (design tokens at the top under :root)
script.js         All behavior (each feature is an isolated IIFE)
DESIGN-SPEC.md    The design system: tokens, type, components, rationale
assets/logo/
  svg-logos/      Logo lockups, icons, and favicon (SVG)
  png-logos/      Same set as PNG
```

## Features

- **Light/dark theme** — toggle in the nav; follows the visitor's OS setting
  on first visit, remembers their choice (localStorage), no flash on load.
- **Services explorer** — accessible tab list (arrow-key navigation) with a
  sliding indicator; each service links to its own Cal.com booking page and a
  "Quote this service" shortcut that pre-fills the contact form.
- **Season calendar** — interactive Mar–Nov chart of when each trade runs;
  hover or tap a month to see what the crew is doing then.
- **FAQ** — native `<details>` accordion with animated open/close.
- **Quote form** — name / phone / email / service / message with inline
  validation. **Not wired to a backend yet** (see checklist below).
- **Booking** — Cal.com links in the hero, each service panel, the quote
  band, the contact grid, and the footer.
- Scroll-reveal animations, magnetic buttons, self-drawing hairlines — all
  disabled automatically for visitors with reduced-motion enabled.

## Design in one paragraph

Besley (a sturdy Clarendon-style serif) for display type, Archivo for body
text, Glacial Indifference for the wordmark. Warm off-white / true near-black
themes with hairline structure and a pine-green accent used sparingly: the
logo, primary buttons, the hero underline, and the calendar bars. Full detail
in [DESIGN-SPEC.md](DESIGN-SPEC.md).

## Editing common things

| What | Where |
|---|---|
| Prices ("From $____") | `index.html` — search for `price-blank`, replace the `____` |
| Phone / email / hours | `index.html` — search for `402-2737` or `improvewithinspire` |
| Service copy & scope lists | `index.html` — the `svc-panel` blocks |
| Season windows | `index.html` — `data-from`/`data-to` on `.cal-row` (3=Mar … 11=Nov) and the bar's `grid-column` |
| Colors / fonts | `styles.css` — token block at the top |
| Booking URLs | `index.html` — search for `cal.com` |

## Before launch

- [ ] Wire the quote form to a backend (Formspree, Netlify Forms, or similar) —
      the hook is marked with a `TODO` in `script.js`.
- [ ] Fill in the four prices.
- [ ] Verify the Cal.com event slugs — note the lawn mowing event is currently
      `lawn-mowiing` (double "i") on Cal.com; the site links to it as-is.
- [ ] Consider self-hosting the Glacial Indifference font files (currently
      loaded from cdnfonts.com, a third-party CDN).
- [ ] Add real `og:image` meta tags with absolute URLs once the domain is live.

## Credits

**The crew:** Shivansh Upadhyay · Shaurya Thakur · Ashwin Balaji

Website built by [@shiva-dev-229](https://github.com/shiva-dev-229).
