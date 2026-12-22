# Fonts

All three families are licensed under the SIL Open Font License 1.1 (texts alongside).

| Family | Files | Modified? |
|---|---|---|
| Fraunces | `fraunces*.woff2` | Subset by `scripts/build-fonts.py` (latin + Turkish-only latin-ext), weight axis cut to 400–600, WONK fixed at 0. `fraunces-harita*` is the italic for one map label. No Reserved Font Name. |
| Instrument Sans | `instrument-sans*.woff2` | Subset the same way. No Reserved Font Name. |
| IBM Plex Mono | `ibm-plex-mono-*.woff2` | **Unmodified**, exactly as distributed by Fontsource. IBM's upstream licence reserves the name "Plex", and the OFL treats a subset as a Modified Version, so Plex is never subset. |

Name tables (including licence fields) are kept in the subset files.
