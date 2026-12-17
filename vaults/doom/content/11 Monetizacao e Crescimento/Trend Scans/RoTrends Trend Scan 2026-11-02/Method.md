---
tags: [business, trends, scan, method]
updated: 2026-11-02
---
# Method - RoTrends Trend Scan 2026-11-02
- **Who/when:** Claude, 2026-11-02, as a logged-out visitor (no account, no payment), built-in browser.
- **Pages opened:** `/` (home, lists change between loads), `/trending-roblox-games` (10 rows), `/games` (Analyze table, 6 of 26 metrics default), 13 `/game/<id>/<slug>` pages.
- **Deviations from the skill:** the "Explore List" click did not navigate; the Analyze table was used instead. Sorting by Visits and pages 2+ returned "No data" or did not work logged-out, so only rows 1-50 by players-now were read. I did not call any internal data API. Date window used: created on or after 2026-08-04 (about 90 days); Steal An Egg (2026-07-25) included as a reference.
- **Crowding:** RoTrends' own search box, title substring, 2026-11-02; Roblox search was not used.
- **Tools:** `trend_calc.py` for age, screening ratio and peak-vs-now labels.
- **Files:** `rows.csv` (collected rows), `screened.csv` (calculator output), [[Analysis]]. No screenshots were saved.
