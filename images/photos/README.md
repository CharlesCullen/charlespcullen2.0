# My photo library

All my sailing and life photos live here, sorted by year and then by country.

```
photos/
  2026/
    australia/
    italy/
    spain/
  2025/
    ireland/
    italy/
  pre-2025/     <- older photos, not split by country
  other/        <- photos that aren't sailing, or don't fit a year and country
```

## Sorting new photos

1. Open the photo to see what it is.
2. Drag it into the right year and country folder.
3. If a year or country folder doesn't exist yet, make it (see the naming rules below).
4. If it isn't sailing, or you don't know the year, put it in `other`.

Then give it the next number in that folder (see the naming rules below).

## Naming rules (important)

- **Lowercase, with dashes instead of spaces**: `spain`, `new-zealand`, `2026-spain-01.jpg`.
  My Mac ignores capital letters, but the live website doesn't: a folder called
  `Spain` would work when I double-click a page and then break once I push.
- **Years** are four numbers: `2026`, `2025`.
- **Countries** are written in English: `spain`, `italy`, `australia`, `ireland`.
- **Photos** are named `year-country-number.jpg`, e.g. `2026-spain-03.jpg`.
  Photos in `pre-2025` are named `pre-2025-number.jpg`, e.g. `pre-2025-04.jpg`.
  Photos in `other` are named `other-number.jpg`, e.g. `other-03.jpg`.
  Use two digits for the number (`01`, `02` ... `10`), so they stay in order.

## Adding a new photo

1. Make it a JPG, about 1920 pixels wide, and ideally under about 500 KB.
2. Put it in its year and country folder, with the next number.
   E.g. if `2026/spain` has `01` to `04`, the new one is `2026-spain-05.jpg`.
3. To show it on the site, use its full path, e.g. `images/photos/2026/spain/2026-spain-05.jpg`.

Note: GitHub doesn't keep empty folders. A year or country folder only appears
on GitHub once there's a photo inside it.
