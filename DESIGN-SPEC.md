# Inspire Home Improvement — Design Spec (v4, interactive serif)

Single static site: `index.html`, `styles.css`, `script.js`, `assets/logo/`.
Plain HTML/CSS/vanilla JS. No frameworks, no build tools.

## Concept

Sturdy serif minimalism with light/dark themes and informative interactivity.
Structure drawn with hairlines; personality from Besley display type, italic
accent words, and a pine-green accent. Interactive components encode real
business data (service scopes, Wisconsin season windows) rather than decorate.

## Tokens (via `[data-theme]` on `<html>`)

Light: bg #fbfaf7, ink #1c1a15, accent #375a3c (pine).
Dark:  bg #0a0908 (true near-black), ink #eceade, accent #a8c49d (sage).
Hairlines are alpha mixes of the ink. Pills (999px radius) for CTAs only.

**Green policy (client asked for "less green"):** the accent appears ONLY in
the logo mark, primary CTA buttons, the hero "& sprayed." + scrawl, the
calendar bars, and functional feedback (focus rings, select flash). All
eyebrows, header italics, season tags, markers, and hovers are ink/muted.

## Typography

- Display: **Besley** (Clarendon-flavored serif, real italics) — headings,
  service names, prices, mega phone, captions.
- Body: **Archivo** — prose, labels (uppercase, tracked), buttons, forms.
- Logo wordmark: **Glacial Indifference** (cdnfonts), uppercase, tracked.
- Section headers carry one italic word in the accent color.
- Deliberately avoids current AI-default faces (Inter, Space Grotesk,
  Instrument Serif, Fraunces).

## Logo

Client Canva exports in `assets/logo/1–4.svg` (untouched). `mark.svg` is the
cleaned derivative (plates stripped, cropped, pine green). Nav/footer inline
the path with `fill="currentColor"` tinted `var(--accent)`. `favicon.svg` =
sage mark on near-black. (A hero parallax mark was tried and removed at the
client's request — keep the hero typographic.)

## Booking (Cal.com)

General: https://cal.com/inspire-homeimprovement-2gd06t — linked from hero,
quote band ("Rather not call?"), contact grid ("Book online" cell), footer,
and schema.org ReserveAction. Per-service links (each service panel's "Book
online ↗"): /seal-coating, /lawn-mowiing (client's actual slug — sic),
/pressure-washing, /pesticide-spraying, with their overlay/month_view params.
All external links: target="_blank" rel="noopener".

## Signature / interactive components

- Hero: word-mask reveal; "& sprayed." in accent green with a hand-drawn SVG
  underline that draws itself after the words land; parallax logo mark behind.
- Services explorer (#services): vertical serif tab list (full ARIA tabs +
  arrow-key nav); selected name goes italic-green and indents; panels swap
  with a rise animation; each panel ends in "From $____" (client fills in)
  and a "Quote this service ↓" link that pre-fills + flashes the contact
  form's service select.
- Season calendar (#calendar): 9-month (Mar–Nov) grid; green bars span each
  trade's real working window (Seal May–Oct, Mow Apr–Nov, Wash Apr–Oct,
  Spray Mar–Sep). Hover/focus a month → other rows dim and an italic caption
  reports what's running ("July: all four trades are running."); click pins
  a month for touch; hovering a row reports its window.
- FAQ (#faq): native `<details>` accordion, plus-to-minus mark; open/close
  height is animated via the Web Animations API (motion-safe).
- Micro-interactions: magnetic primary buttons (drift toward the cursor,
  hover devices only), a 2px ink indicator that slides between service tabs,
  calendar bars grow across their season on first view (staggered), nav-link
  underlines draw in from the left, form-field underlines draw in ink on
  focus. Section hairlines draw across on first view; reveals stagger.
- Logo assets live under assets/logo/svg-logos/ and png-logos/ (client's
  naming: logo-full-*/logo-icon-*/favicon per background). Favicon path:
  assets/logo/svg-logos/favicon.svg.

## Structure

nav (fixed, blur on scroll; theme toggle + Call Now pill) → hero → services →
calendar → about (#about) → why (#why, 4 trust blocks) → faq → quote
(#quote, giant italic tel: number) → contact (#contact, details grid +
underline-field form) → footer (crew: Shivansh Upadhyay, Shaurya Thakur,
Ashwin Balaji; no team section, no ghost wordmark, no photo/gallery section).
Hours: Mon–Sun, 7am–6pm. Contact: (262) 402-2737 /
improvewithinspire@gmail.com. Footer bottom credits @shiva-dev-229 (GitHub).

## Behavior (script.js)

Theme toggle (localStorage + prefers-color-scheme, set pre-paint; syncs meta
theme-color + aria-label) · IO reveals (.reveal, .section-line) · combined
scroll listener for nav state + hero-mark parallax (rAF, motion-safe) ·
services tabs · calendar hover/pin logic with aria-live caption · quote-link
form pre-fill · form validation + status (backend TODO). Reduced motion:
global CSS kill switch plus explicit resets (hero words visible, scrawl
drawn, hairlines full, parallax off).
