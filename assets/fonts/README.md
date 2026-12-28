# Fonts

The site self-hosts Latin subsets of these fonts so it loads without third-party requests.

| Font | Weights / styles | License |
| --- | --- | --- |
| Instrument Serif | 400 regular, 400 italic | SIL Open Font License 1.1 — `OFL-instrumentserif.txt` |
| Manrope | 400–800 variable | SIL Open Font License 1.1 — `OFL-manrope.txt` |
| IBM Plex Mono | 400, 500, 600 | SIL Open Font License 1.1 — `OFL-ibmplexmono.txt` |

The `.woff2` files are the Latin subsets served by Google Fonts. The full license texts are kept beside them.

The `.woff2` files are not stored in Git. The Pages workflow (`.github/workflows/pages.yml`) downloads the same files from the pinned `@fontsource` packages on jsDelivr and checks each SHA-256 hash before deploy. The deployed site serves them from its own origin, so visitors make no third-party font requests.
