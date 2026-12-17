# Editing Ainun’s portfolio

All frequently updated content lives in `src/content/portfolio.ts`. Components should not need editing to add your details.

## Profiles and assets

- `personal.profiles`: GitHub, LinkedIn, ORCID, Google Scholar, public email, and CV. The final public academic CV is hosted unchanged at `public/Atika_Hossain_Ainun_CV.pdf`. The hero provides a new-tab PDF link and a download link. ORCID and email are omitted from social buttons; the email remains in the contact section. Do not copy private CV versions, manuscripts, or research data into `public/`.
- `personal.siteUrl`: your final HTTPS domain. This enables canonical URLs and the correct social image origin.
- `personal.assets`: the original mascot PNGs remain unchanged. The hero uses `emptyBubble`, the existing fish-free bubble artwork. Ambient and game fish use the separate original fish sprite. Next.js delivers optimized renditions without changing source files, aspect ratio, or transparency.
- `personal.curiosity`: optional status. Leave blank to hide it.

## Research and experience

`research` contains the central question, three connected interests, and prospective directions. The separate research-area heading and introductory paragraph have been removed. Responsible AI is explicitly an emerging interest. `interests` contains related interdisciplinary interests. The dedicated research experience subsection has been removed at the owner?s request. Research history remains in the compact journey and the unchanged public CV; do not add the unpublished manuscript title, venue, findings, novel mechanisms, research data, or thesis/platform download links.

The hero uses `personal.introduction`, `personal.background`, and `personal.motto`. `experience` drives the chronological journey, with two ongoing roles shown honestly as overlapping periods. Do not add scores, honors, or unsupported accomplishments. The browser title is the owner's name, without professional labels.

## Projects

The four featured projects are Kovira, Yummunity, Scribbler and TravelStay Bangladesh. Filters are All, Design and Development. Set `featured: false` to archive a project. Cards display approved descriptions, documented contributions and existing links. `official` is the primary destination when present, otherwise `github`; `live` is the optional Google Play destination for Kovira. Kovira is credited as product and interface design at Glosper Studio, not independent application development.

Until real covers are supplied, the site shows decorative pixel-art compositions, not simulated product screenshots. Empty-content labels are not shown in the production interface. Place actual images in `public/images` and set a root-relative path. Add a factual description and process when ready.

The `skills` configuration and existing logos are retained for future use. The skills section is not rendered and reserves no page space.

## Personal corner

- `bookshelf` is a typed tuple of exactly three entries: previous, current, next. Each supports title, author, note, and cover. Unconfigured entries show illustrated book covers and their reading-slot labels, without invented titles or empty-content notices. The middle book is emphasized.
- `src/content/quote.json` stores the manually chosen quote, author and source. It stays unchanged until you edit it. There is no date-based selection, midnight timer or automatic rotation.
- `games` has currently playing and playing next entries, with optional artwork and note. Unconfigured entries are omitted. Until a title is supplied, the illustrated gaming panel links to the on-page aquarium.

## Interaction and accessibility

Motion can be disabled in the navigation; the preference is stored locally. OS reduced-motion preference always wins. Bubble Munch accepts native button activation with mouse, touch, Enter, and Space. In still-water/reduced-motion mode, bubbles remain stationary and catches are immediate. With motion enabled, keyboard activation uses the same swimming and mouth collision as pointer input. Restart replaces the entire session, including targets, particles and spawn clock. No game interaction is required to read the portfolio.

The site has no contact form or backend. Configure a real email to enable contact by mail. It never publishes invented contact details.

## Underwater environment

`PixelArt.tsx` contains the reusable shaded pixel illustrations. `UnderwaterEnvironment.tsx` places habitats and uses one IntersectionObserver to pause offscreen scenes. Ambient motion is implemented with CSS transforms and opacity in `ocean-world.css`; it respects the existing motion toggle, OS reduced motion, and tab visibility. All environmental layers ignore pointer events and are hidden from assistive technology. The original fish source files remain unchanged.

## Dive crew

`cats` contains Leona, Mishti and Serene in that order. Set each `description` to your own personality note to enable its hover/focus/tap disclosure. Blank descriptions intentionally produce no invented biography or empty tooltip. The three PNGs are lossless 724?724 crops of the original 2172?724 `D:\Work\Depo\cats.png`; the source is untouched.

## Endless aquarium

Bubble Munch starts only on request and has Pause, Resume, Restart and End session controls. It caps the scene at 12 bubbles and four eight-particle bursts. Normal bubbles are worth 10/20/30 points; pearls are worth 50. Every three consecutive catches raises the multiplier, capped at 5?; a selected bubble escaping resets it. Every eight catches raises difficulty, while speed, spawn frequency and fish growth have caps. Personal best uses `bubble-munch-best` in localStorage and survives restarts; storage failures do not break play.

`src/lib/swimming.ts` controls the game with velocity, arrival braking, low-speed facing changes and a maximum 12-degree body tilt. `SwimmingFish.tsx` uses six independently timed, full-width CSS lanes, with offscreen entry/exit, modest drift, and no fish schools. Both systems stop offscreen or in hidden tabs. Reduced motion and the motion toggle disable travel. The original sprite is never distorted; no synthetic fin frames are used.

`WorldArt.tsx` supplies the retained project motifs. Its older creature drawings are not rendered. The environment keeps original fish, bubbles, shells and reef decorations. Kovira uses a pastel pixel-art ledger and coin to match the portfolio, rather than its official branding. Yummunity and Scribbler keep journal/drawing illustrations. These covers are decorative illustrations, not product screenshots.

## Water motion

`src/app/fluid-water.css` controls the transparent navigation surface, shifting edge highlights, pointer-following sheen, background light ribbons and gently floating project art. Text and click targets stay fixed. The mobile dropdown uses a more opaque surface for readability. The global motion toggle and OS reduced motion stop these effects; offscreen art and hidden-tab CSS animations pause. Navigation pointer listeners are removed when motion is disabled.
