# Locally hosted typefaces

The approved UI families are Manrope (headings), DM Sans (body), and IBM Plex Mono (limited technical detail). Latin WOFF2 subsets are hosted under `public/fonts/` and declared with `font-display: swap` in `src/fonts.css`. Two primary families are preloaded; system fallbacks cover characters outside the subsets. Total font payload is approximately 102 kB, with no font request to Google at runtime.

All three families use the SIL Open Font License. Full upstream licence/copyright notices are preserved in `public/licenses/`.

| Family | Local asset | Upstream source |
| --- | --- | --- |
| Manrope, weights 400-800 | manrope-latin.woff2 | [Google Fonts family](https://fonts.google.com/specimen/Manrope), [OFL](https://github.com/google/fonts/blob/main/ofl/manrope/OFL.txt) |
| DM Sans, weights 400-700 | dm-sans-latin.woff2 | [Google Fonts family](https://fonts.google.com/specimen/DM+Sans), [OFL](https://github.com/google/fonts/blob/main/ofl/dmsans/OFL.txt) |
| IBM Plex Mono, regular | ibm-plex-mono-latin.woff2 | [Google Fonts family](https://fonts.google.com/specimen/IBM+Plex+Mono), [OFL](https://github.com/google/fonts/blob/main/ofl/ibmplexmono/OFL.txt) |

The social preview is a deterministic browser-rendered composition using these local fonts and the existing portrait. Portrait-based favicon/touch icons retain the existing photograph with the approved Forest/Copper frame. No replacement logo, invented client identity or altered project screenshot was generated.
