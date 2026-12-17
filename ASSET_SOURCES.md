# Asset provenance

- `images/projects/kovira-banner.png`: unmodified official Glosper Studio banner from https://raw.githubusercontent.com/Glospers/Kovira/HEAD/assets/banner.png, used for the owner's requested design portfolio credit. Repository: https://github.com/Glospers/Kovira. The repository reserves rights; this asset is not represented as freely licensed.
- Public project sources reviewed: https://github.com/ainun-11/Kovira, https://github.com/ainun-11/Yummunity-blog, https://github.com/ainun-11/scribbler-realtime. Yummunity includes generic content images but no suitable project screenshots; Scribbler exposes its Socket.IO/Express relay backend and no images. Existing illustrative covers remain, without claiming to be screenshots.

- `ainun-bubble.png` and `ainun-fish.png`: original user-supplied files from D:/Work/Depo, unchanged.
- `empty-bubble.png`: generated edit of the original fish-in-bubble composition using the image-generation skill, removing the enclosed fish while retaining the bubble aesthetic. The source original is preserved.
- `images/cats/{leona,mishti,serene}.png`: lossless rectangular crops at x=0,724,1448, each 724?724, from the user-supplied `cats.png`. Raw RGBA equality checked against those exact source regions. No regeneration or repainting.
- `images/technology/*.svg`: Simple Icons, monochrome styling; each upstream source and available license is recorded in `images/technology/sources.json`. Brand marks identify the named tools, without implying endorsement.
- `WorldArt.tsx`: project-local stepped pixel illustration paths for the requested project concepts and underwater creatures.

- Fonts: Geist Latin WOFF2 retained from the existing Google Fonts build; Cormorant Garamond normal/italic variable fonts from https://github.com/google/fonts/tree/main/ofl/cormorantgaramond. OFL licenses bundled in `public/fonts`.

The shipped Cormorant Garamond files are compact Latin WOFF2 subsets from the Fontsource variable-font distribution (`@fontsource-variable/cormorant-garamond`), retaining the same family and variable weights. Combined local font payload is approximately 106 KB.
