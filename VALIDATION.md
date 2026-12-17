# Validation

Checked on 16 December 2026 using Node.js 22.24 and installed Google Chrome.

- Production build: passed, including TypeScript validation.
- ESLint: passed without warnings.
- Playwright: all 39 tests passed across 1440px desktop, 768px tablet, and 390px mobile viewports. Rendering, navigation, and accessibility checks were repeated after the final decorative sizing correction.
- Additional overflow checks: passed at 320px and 1024px.
- Automated axe checks: no WCAG A/AA findings in tested page and active-game states. Automated scans do not replace a comprehensive manual accessibility audit.
- Game coverage: keyboard completion, mouse/touch activation of floating bubbles, reduced motion, fish containment, interrupted-swim restart, completion/reset, and disabling motion during a swim without duplicate feeding.
- Environment coverage: decorative layers ignore pointer events, recurring fish use the original asset, offscreen scenes pause, and the motion toggle stops environmental animation. Final desktop and mobile screenshots were visually reviewed.
- Personal corner: three selectable books; daily verse consistency and live midnight rollover.
- Assets: original mascot source files have identical SHA-256 hashes to the supplied PNGs. Images, favicon, and generated social image return HTTP 200.
- Production dependency audit: zero findings after updating Next.js to 15.5.29, React to 19.1.10, and overriding PostCSS to a patched compatible 8.x release.

## Before public launch

Add the real site domain, desired profile URLs, CV, email, research metadata, and personal entries in `src/content/portfolio.ts`. Missing links and empty content labels are hidden; unconfigured books and project covers use decorative illustrations. The gaming panel links to the aquarium until actual game titles are supplied. No publication claims, project metrics, or personal contact information were fabricated.

The full development dependency audit still reports advisories in build/lint tooling (tar and minimatch dependency chains). These are excluded from the clean production audit above. They have not been forced across incompatible major versions. Review upstream tooling updates before using the build toolchain on untrusted inputs.

Browser tests currently run in Chromium; Safari and Firefox were not tested. Font downloads require network access at build time; fonts are self-hosted for visitors.


## Editorial refinement ? 16 December 2026

- Updated to Atika Hossain Ainun / Ainun 11; verified supplied LinkedIn and ORCID destinations in the rendered page.
- Added gliding navigation bubble with active-section, hover and keyboard-focus tracking; reduced motion disables its transition.
- Expanded fluid content widths, asymmetric project features, stronger research typography, bubble identity/favicon, supplied books and games. Original mascot artwork unchanged.
- Production build includes lint/type checking. All 39 Playwright tests passed across desktop, tablet and mobile, including axe WCAG AA, motion, aquarium, image loading, project filtering and navigation-marker alignment. Additional 320px/1024px overflow checks passed.
- Layout review used rendered desktop/mobile screenshots and source inspection. Book-cover typography refined following screenshot review. Actual photographs, project screenshots and book covers were not supplied; no stock imagery was invented to represent personal work.
- Impeccable context launcher could not install its engine; its layout/craft guidance was applied directly with Playwright checks instead.
- Taste automated runner result: GATE: ERROR (the copy (the page showed no <main>, <section> or <h1> to lint); consistency.mjs could not walk 1440, 390; check.mjs could not run (exit 2: check: timed out)). Not rerun per runner instruction. Its copy/layout checks are not claimed as passed. Independent Playwright tests and screenshots successfully rendered the page.


## Underwater environment and endless aquarium ? 16 December 2026

- Production build passes compilation, lint and TypeScript checks. Desktop 1440px, tablet 768px and mobile 390px browser coverage includes render errors, image decode, filters, navigation, bookshelf and daily verse. Additional 320px and 1024px layouts have no horizontal overflow.
- New tests cover bounded acceleration/turning and delta-time consistency; actual moving-target catches; endless spawning capped at 12; score/combo/growth and local best; pause/resume/restart/end; offscreen suspension; paused resizing; green statuses; six skill groups and three independent cat sprites. A random near-mouth spawn exposed an incorrect test assumption about immediate catches; the test now selects a distant target.
- Cat crops verified by raw RGBA comparison against the exact source regions: all three match. Both original mascot PNGs remain byte-identical to the supplied files. The empty bubble is a new derived image, not an overwrite.
- Project cover art, skills, cats, the hero and aquarium were reviewed in browser screenshots. Readable text is excluded from the ambient decorative layer with a layout-aware SVG mask.
- No unsupported skills ratings, cat biographies, screenshots, publication details or contact links were added.

Final focused regression: all 18 aquarium/render tests passed across desktop, tablet and mobile after the paused-resize fix and corrected distant-target test. The running mobile game also returned zero axe WCAG 2 A/AA and 2.1 AA violations. Original content/navigation tests passed in the full-suite run; the single near-mouth test assumption was resolved as described above.

A later Google Fonts download failure was resolved by bundling Geist and Cormorant Garamond locally as WOFF2. This removes build-time font network access and retains the serif/sans typography.

## Curated portfolio and natural swimming — 16 December 2026

- Public portfolio now features exactly Safety & Support, Kovira, Yummunity and Scribbler, with All / Manuscripts / Design / Development filters. TravelStay and skill configuration remain available without rendered sections. Single-result filters use a full-width composition.
- Research is limited to interests and the approved manuscript acknowledgement. Removed the expandable disclosure and unused research detail schema. Inspected public assets and production route manifest: no research detail routes, manuscript/thesis downloads, methodology, findings, participant details or prototype assets.
- Degree added to the introductory bio; current role links to Glosper Studio. Corrected The Art of Allowing authors without changing the other books. Cats, poetry, games, typography and palette retained.
- Kovira uses its official unmodified banner, with product/interface design attribution and repository/Google Play links. All four GitHub destinations, Glosper Studio and Google Play returned HTTP 200. Sources recorded in ASSET_SOURCES.md.
- Six separated ambient lanes use the original sprite, opposite directions, independent timing, modest bob/tilt and offscreen entry/exit. Removed fish schools and added creatures from rendering. No synthetic fin frames or sprite distortion.
- Game steering now uses velocity, smooth acceleration/deceleration, low-speed direction changes and body tilt capped at 12 degrees. Tests cover arrival above/below/behind/alongside, reversal speed, containment, scoring, combos, personal best, endless spawning, pause/resume/restart/end, keyboard input and reduced motion.
- All 51 Playwright checks passed across desktop, tablet and mobile. Twelve production-preview render/filter/navigation/accessibility/reduced-motion checks also passed. Automated page and active-game axe scans reported no WCAG A/AA findings. Browser coverage remains installed Chrome; Firefox/Safari were not tested.
- Desktop/mobile screenshots, both ambient crossing directions and game motion samples were reviewed. Additional 320px, 768px and 1024px overflow checks passed. A final mobile hero caption/scroll-link spacing correction followed visual review.
- Production build and standalone ESLint passed. Original fish and bubble PNGs remain byte-identical to the supplied files; all three cat crops still match source pixels. Fonts are bundled locally and do not require network access at build time.
Final mobile hero spacing verified in Chrome: the caption and scroll link are separated, with no horizontal overflow. Production build repeated successfully after the CSS correction.

## Flowing water navigation — 17 December 2026

- Added a translucent navbar surface with animated edges, drifting reflections and a damped pointer-following highlight. Link positions and hit targets remain stationary. The mobile dropdown has a stronger tint for legibility.
- Added slow refracted-light ribbons across the environmental layer, more buoyant hero/orbit motion, and independently timed floating project illustrations. No additional fish clusters or creature assets.
- Fifteen focused Playwright checks passed across desktop, tablet and mobile: rendering, images, overflow, navigation, axe accessibility, steady link positions during animation, the motion toggle and reduced motion. Additional 320/390/768/1440px overflow checks passed. Desktop, scrolled-page and mobile-menu screenshots reviewed. Standalone ESLint passed.
- Offscreen decorative scenes and hidden-tab CSS animations pause. Pointer tracking is disabled when the user requests still waters or reduced motion.
