---
tags: [business, builtbybit, market-study, workflow, automation]
updated: 2026-11-07
sources:
  - built and tested 2026-11-07 while making [[BuiltByBit Roblox Best Sellers - 100+ Sales Study (2026-11-07)]]
---
# BuiltByBit Market Study - Automation How-To

How to re-run the BuiltByBit best-seller study without a browser. Everything below was run on 2026-11-07 and worked.

## Run it
Python: `ComfyUI_windows_portable/python_embeded/python.exe -I` (it has `requests` and `PIL`; there's no bs4 or lxml, so the scripts parse HTML with the standard library).

1. **Scrape.** About 4 minutes for 177 items. It caches every page in `<out>/html/`, so a re-run is instant. Delete `html/` to get fresh numbers.
   `python -I scripts/bbb_scrape.py <out_dir> 100`
   It writes `items.json`, `items.csv` and `covers/<id>.jpg`. The last argument is the minimum sales.
2. **Cover sheets** (12 per sheet, rank order, labelled "#rank title | sales | price"):
   `python -I scripts/bbb_sheets.py <out_dir> <out_dir>/sheets 12`
3. **Look at every sheet** and fill `visual_notes.tsv` (rank, cover_type, text_on_cover, notes). This is the one step that needs eyes. Use the cover-type labels from the study so counts stay comparable.
4. **Table note:**
   `python -I scripts/bbb_table.py <data_dir> "<vault>/Business/BuiltByBit Market Study/BuiltByBit Best Sellers - Per-Item Table (<date>).md" <date>`
5. Compare with the last run's `data/items.json`: new items over 100, sales gained per item, price changes, new V2/V3 launches.

## Where the data lives on the site
- **List of every paid Roblox item, sorted by sales:** `https://builtbybit.com/resources/result?category_id=31&type=paid&sort=download_count&page=N` (21 per page).
  - `category_id=31` is all of Roblox. `type=paid` removes free items, which otherwise fill the top with 20,000-download freebies.
  - Other sorts: `sort=grossing` (seems to cover recent sales only), `price_low`, `price_high`, `date_published`, `date_updated`.
  - **The sort is not strict.** It's close to purchases, but promoted items get mixed in (a $6 item with 1 sale showed at #4 on page 1). So the scraper reads pages until 3 pages in a row top out under the minimum, then sorts by the real purchase count itself. On 2026-11-07 nothing over 100 appeared after page 14 (checked up to page 40).
  - Category pages (`/resources/roblox/maps/` etc.) are landing pages without the sort. The "Browse all" button goes to the `result?category_id=` URL.
- **List card** (`.structItem--resourceInner`): title link `.structItem-title a` (the id is the number after the last dot), creator `.username`, category in `.structItem-parts li:nth-child(2)`, tagline `.structItem-resourceTagLine`, price `.priceIcon-text`, cover `img.resourceCoverImage` (swap `?preset=cardr2` for `?preset=fullr2` to get the big version), and "N purchases" in the text.
- **Item page** (`/resources/<slug>.<id>/`):
  - Sidebar `.resourceSidebar` text holds "N Views", "N Purchases", "N Downloads", "<date> Published", "<date> Updated", "x star(s) Average rating (n)", file size, the Open source / DRM-free / Unobfuscated / AI-use flags, and "Creators <name> Owner". Cut the text at "Recommended for you", or the other items' stats leak in. Bundle blurbs also contain the word "Creators".
  - Tags `.tagItem` appear twice on the page (dedupe) and include the language.
  - Tabs `.resourceTabs` give "Updates (n)" and "Reviews (n)".
  - Gallery: the first `.splide` slider (the second is the thumbnail strip), or one `img.resourceSingleCarousel`.
  - Video: `iframe` in `.resourceVideoWrapper` (YouTube).
  - Description: `.resourceBody-main .bbWrapper`. Some are images only (UXPLIMA). Those images sit on `img.builtbybit.com` / `cdn.inovixi.com`.
  - Some older items show "N/A" for Published (15 of 177).
- Plain `requests` with a normal browser User-Agent works (HTTP 200). The scraper waits 0.6 s between pages. Keep it polite.

## Ideas for the automated version (not built)
- Run weekly and store each run under `data/<date>/`, then report: new entries over 100, the fastest risers by sales gained since last week, and new V2/V3 launches.
- Track the stud-UI lane on its own (search the titles for "stud"), since that's Vanta's first product.
- Cover labelling could be sped up by having a model label covers from the sheets. Check its labels against `visual_notes.tsv` before trusting it.
