# Fonts

All families are licensed under the SIL Open Font License 1.1 (texts alongside), none with a Reserved Font Name, so they may be cut down.

| Family | Files | What was changed |
|---|---|---|
| Libre Caslon Condensed | `caslon-condensed*.woff2` | Subset by `scripts/build-fonts.py` to basic Latin, plus a small file with the Turkish letters. |
| Libre Caslon Text | `caslon-text*.woff2` | Subset the same way: regular, italic and bold. |
| Besley | `besley*.woff2` | Subset the same way, weight axis cut to 400–700. |
| Vollkorn | `lira.woff2` | One glyph, ₺, which the other three don't have. |

Name tables (including copyright fields) are kept in the subset files.
