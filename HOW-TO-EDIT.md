# How to edit the website

You don't need any special tools. Open the files in VS Code, change them,
save, and refresh the page in your browser to see the change.

## Where things are

| What | File |
|---|---|
| The home page | `index.html` |
| Colours, fonts and layout for every page | `css/style.css` |
| Your events (next event, calendar, results) | `data/events.js` |
| Your partners | `data/partners.js` |
| All photos (sorted by year and country) | `images/photos` |
| Logos, tab icon and link-preview picture | `images/logos` and `images/site` |
| The code that makes things work (you shouldn't need to touch it) | `js/main.js` |

## See your changes

Double-click `index.html` in Finder. It opens in your browser.
After you save a change, go back to the browser and press **Cmd + R** to refresh.

## Change text

All the words on the site are written in the first person, as me talking to the
reader ("I race a Moth", "my partners"). Keep new text the same way.

1. Open `index.html`.
2. Find the section you want. Each one starts with a comment in capitals, like this:
   ```html
   <!-- ================================================================
        4. SHORT INTRODUCTION
        ...
   ```
   Comments are notes for you. They don't show on the page.
3. Change only the words **between** the tags. For example, in
   `<h2>Flying a Moth, building a company</h2>`, change only
   `Flying a Moth, building a company`.
4. Save, then refresh the browser.

Be careful not to delete the `<` `>` tags or the quote marks `"`.
If the page suddenly looks broken, press **Cmd + Z** in VS Code until it's fixed.

**Header and footer:** these must be the same on every page. When you change one,
make the same change on every page.

## Swap a photo

### Where the pictures live

| Folder | What's in it |
|---|---|
| `images/photos` | My photo library: every sailing and life photo, in year and country folders, numbered (e.g. `2026/spain/2026-spain-02.jpg`). The rules for naming and adding photos are in `images/photos/README.md`. |
| `images/logos` | My CC logo and the partner logos |
| `images/site` | The tab icon and the link-preview picture |
| `images/press` | The large press-kit downloads on the Media page |
| `images/books` | Book covers, if I ever add my own |

### Which photo shows where

Each photo is saved **once**, and a page can use the same photo in several places.

| Page | Spot | Photo |
|---|---|---|
| Home | Big photo at the top | `2025/italy/2025-italy-02.jpg` |
| Home | Next to the introduction | `pre-2025/pre-2025-05.jpg` |
| Home and Media | The six Instagram squares (only shown until the live feed loads) | `2025-italy-01`, `2026-spain-01`, `2026-spain-02`, `2026-spain-03`, `2026-australia-02`, `pre-2025-06` |
| About | Top: Sailor | `2026/australia/2026-australia-09.jpg` |
| About | Top: Engineer | `2026/spain/2026-spain-03.jpg` |
| About | Top: Entrepreneur | `images/logos/partner-parkturtle.png` |
| About | "How I got here" | `2026/australia/2026-australia-05.jpg` |
| About | Timeline: first time on the water | `pre-2025/pre-2025-04.jpg` |
| About | Timeline: Optimist trials | `pre-2025/pre-2025-02.jpg` |
| About | Timeline: Optimist (Ireland bib) | `pre-2025/pre-2025-03.jpg` |
| About | Timeline: Laser | `pre-2025/pre-2025-01.jpg` |
| About | Timeline: WASZP | `pre-2025/pre-2025-06.jpg` |
| About | Timeline: Trinity graduation | `2025/ireland/2025-ireland-01.jpg` |
| About | Timeline: Moth | `2026/australia/2026-australia-04.jpg` |
| About | "What is a Moth?" | `2025/italy/2025-italy-01.jpg` |
| About | Sailing | `2026/australia/2026-australia-01.jpg` |
| About | Engineering | `2026/spain/2026-spain-03.jpg` |
| Partners | Top photo | `2026/spain/2026-spain-02.jpg` |
| Media | Gallery at the top | listed in `data/gallery.js` |
| Media | Press kit previews | `2025-italy-02`, `2026-spain-02`, `2025-italy-01`, `pre-2025-05` |
| Writing | Top photo | `2026/australia/2026-australia-05.jpg` |

### Changing the photo in one spot

1. **Put the new photo in the library** with its year, country and next number
   (see `images/photos/README.md`). Aim for about 1920 pixels wide and under about 500 KB.
   An easy way on a Mac: open it in **Preview** → **Tools** → **Adjust Size**, set the width
   to 1920, then **File** → **Export** as JPEG with the quality slider about two-thirds of the way.
2. **Open the page** (e.g. `index.html`) and find the spot: Cmd + F and search for the
   photo's current name from the table above, e.g. `2025-italy-02`.
3. **Change the file name** in `src="..."` to the new one, e.g.
   `src="images/photos/2026/spain/2026-spain-04.jpg"`.
4. **Update the `alt="..."` text** next to it so it describes the new photo, e.g.
   `alt="Me foiling upwind at the Moth Worlds"`. Screen readers read this out
   to people who can't see the photo.
5. Save and refresh, and update the table above.

Don't replace a library photo with a different photo under the same name: the same file may
be used in other spots, and they would all change.

Photos are cropped to fit their space automatically (except in the gallery): the top photos
fill the screen, the intro photo is upright, and the Instagram photos are square.
Keep the important part of each photo near its middle.

## Add an event

1. Open `data/events.js`.
2. Copy one whole block, from `{` to `},`, like this:
   ```js
   {
     name: "Irish Moth Nationals",
     place: "Howth, Dublin",
     start: "2027-06-12",
     end: "2027-06-14",
     result: ""
   },
   ```
   *(That example is made up. Use your real event.)*
3. Paste it inside the list, between the `[` and `]`, and change the details.
4. Save and refresh.

Rules:
- Dates must be written **year-month-day**: `"2027-06-12"` means 12 June 2027.
- **Dates not confirmed yet?** Leave them empty (`start: "",` and `end: "",`) and
  put the year in `year: "2027",`. The page shows "2027 · Dates TBC" and skips the
  days-to-go count until you add the dates. After 31 December of that year, the
  event moves to Results by itself.
- For a one-day event, use the same date for `start` and `end`.
- Keep the quote marks around every piece of text, and the comma after each `}`.
- Events with dates are sorted by date automatically.

**What happens by itself:**
- The **Next event** box shows the first event that hasn't finished, with a count of days to go.
- The **Season calendar** lists every event that hasn't finished.
- The day after an event's `end` date, it moves to **Results**.

**Adding a result:** after the event, type it between the quote marks, e.g.
`result: "3rd of 42"`. Until you do, the page shows `[TO ADD: result]`.

**Example:** when the Europeans dates are announced, open `data/events.js`
and fill in the Europeans block, e.g. `start: "2027-08-02",` and `end: "2027-08-08",`
(made-up dates), plus the place.

## Partners

Open `data/partners.js`. Each partner is one block, from `{` to `},`. It feeds both the
home page logos and the full cards on the Partners page:

- `about`: one sentence on what the company does.
- `together`: what you do together.
- `category`: the small grey label, e.g. `"Sails"`.
- `media`: paste a YouTube or Instagram post link to show it on their card, e.g.
  `media: "https://www.instagram.com/p/abc123/",`. Leave `""` for none.
  (Videos may not play when you open the page by double-clicking. They will on the live site.)

- Partners show in the order of the list. Move a block up or down to reorder.
- `confirmed: false` adds a yellow "To confirm" tag, for partners that aren't agreed yet.
- To add a logo, put it in `images/logos` (e.g. `partner-north-sails.png`) and write
  `logo: "images/logos/partner-north-sails.png"`.
- To link the card to their website, add the address, e.g. `website: "https://www.northsails.com"`.

## The About page (`about.html`)

- **Story:** change the heading and paragraphs in section 2. Each `<p>...</p>` is one paragraph.
- **Timeline:** each milestone is a block starting `<li class="milestone">`. Copy a block to add
  one, delete a block to remove one, and keep them oldest first. No photo? Delete its `<img ...>` line.
- **Where I'm going:** your upcoming events appear here automatically from `data/events.js`.
  Your longer-term goals are the `<li class="milestone milestone--future">` blocks below them.
- **What is a Moth? / Sailing, Engineering, Entrepreneurship:** change the words directly.

## The Media page (`media.html`)

- **Gallery (top of the page):** the big photos you swipe through come from `data/gallery.js`. The steps are at
  the top of the file. Use photos from the library in `images/photos`. Each photo can have a place and a
  photographer: they appear in the bottom-left corner when the mouse is over the photo. Leave
  either one as `""` to hide it. Captions are switched off for now: to bring them back, change
  `GALLERY_SHOW_CAPTIONS = false` to `true` near the top of `data/gallery.js`. The gallery loops endlessly and moves on by itself after
  5 seconds with no activity. To change the wait, change `GALLERY_WAIT` near the gallery part
  of `js/main.js` (5000 means 5 seconds).
  Photos are never zoomed or cropped: each one shows in full, with dark space around it if its shape doesn't match the screen.
  To let photos zoom in to fill more of the screen, change `GALLERY_MAX_ZOOM` in the same
  place from 1 to, e.g., 1.1 (zoom in by up to 10%).
- **Press articles ("Featured in"):** add them to `data/press.js`. The steps are at the top of
  the file. They're shown newest first. While the list is empty, the page points to your LinkedIn.
- **Videos:** add YouTube or Instagram links to `data/videos.js`. While the list is empty, the page
  points to your Instagram. (YouTube videos won't play when you open the page by double-clicking,
  only on the live site. That's a YouTube rule, not a fault.)
- **Channels:** change the cards directly in `media.html`.
- **Press kit:** the biography is in `media.html`. It's written in the third person on purpose,
  so journalists can copy it straight into an article. The large download photos are in `images/press`.

## The Writing page (`writing.html`)

This used to be called Blog. `blog.html` is now just a small page that forwards old links
to `writing.html`, so leave it in place.

- **Substack posts:** these appear by themselves. Every time you publish on A Sailor's Log,
  the newest title shows on the Writing page and links to the article on Substack. Your Substack
  address is in `data/substack.js` if it ever changes.
- **Poems:** for now this says "Coming soon". Change the words directly in `writing.html`.

## The Learning page (`learning.html`)

- **What I'm reading:** add books to `data/books.js`. The steps are at the top of the file.
  The page sorts them into shelves by itself: **Currently reading** (`reading: true`), then
  **Books I recommend** (`recommended: true`), then **Also on my shelf** (everything else).
  The last two are split into smaller shelves by `genre`. When you finish a book, change
  `reading` to `false` and it moves to its genre under "Books I recommend".
  If you give a book its ISBN (the number above the barcode), the cover appears by itself,
  and clicking the book opens its Goodreads page. Or put your own cover photo in `images/books`
  and write its file name in `cover`. If a cover comes out wrong, try the ISBN of another edition.
- **Essays, videos and poems:** add them to `data/recommended.js`. They show under the books:
  poems first, then essays (both as simple lists), then videos as cards. A YouTube video shows its own picture.
  While a list is empty, it shows "Coming soon."
- **Recommend something to me:** the button goes to your LinkedIn, so people can send you
  a note there. If you later add an email address to `RECOMMEND_EMAIL` in `data/site.js`,
  it switches to email by itself (see "Site settings" below).
- **Top photo:** the page has a plain navy top for now. The steps to add a photo are in a
  note at the top of `learning.html`.

## Live Instagram feed

Open `data/instagram.js` and follow the steps at the top of the file. In short: sign up at
behold.so, connect your Instagram (it must be a Creator or Business account), create a
JSON feed, and paste its link between the quote marks. After that:

- the six squares on the home page show your latest posts by themselves
- the Instagram follower number on the Partners page updates by itself

If the feed ever stops working, the home page falls back to the six photos in `images`.
The live feed needs an internet connection, so it may not show when you open the page
by double-clicking without Wi-Fi.

## Link previews, tab icon and Google

- **Link preview:** when someone shares my site on WhatsApp, LinkedIn or iMessage, it shows
  `images/site/share-preview.jpg` with the page's title and description. To change the picture,
  replace that file with another photo exactly **1200 × 630 pixels**, keeping the same name.
  The title and description come from the `<title>` and `description` lines at the top of each page.
  Apps remember previews for a while, so a new picture can take a few days to show everywhere.
- **Tab icon:** `images/site/favicon.png` (small) and `images/site/apple-touch-icon.png` (phone home screen).
- **Page not found:** `404.html` is shown when someone visits an address that doesn't exist.
- **Google:** `sitemap.xml` lists my pages for search engines. If I ever add a new page,
  add a line for it there too. `robots.txt` tells search engines where the sitemap is.

## Site settings (`data/site.js`)

- **Partner email:** once partner@charlespcullen.com works, type it between the quote marks
  of `PARTNER_EMAIL`. The "Partner with me" button then opens an email instead of LinkedIn.
- **Recommendation email:** type an address between the quote marks of `RECOMMEND_EMAIL`.
  The "Recommend something to me" button on the Learning page then opens an email with a
  short form already filled in, instead of going to LinkedIn. The code is public, so only use an
  address you're happy for anyone to see.
- **Visitor stats:** once you've signed up at goatcounter.com, type your code (the first part
  of your dashboard address) between the quote marks of `GOATCOUNTER_CODE`. Visits are only
  counted on the live site, so double-clicking a file on your Mac won't count.

## Yellow [TO ADD] boxes

Anything in a yellow box with dashes around it is information that's still missing.
Search the files for `TO ADD` to find them all. Replace each one with the real fact.
Never leave one on the live site.

## Saving to GitHub

When you're happy, open **GitHub Desktop**, check the list of changed files,
write a short summary (e.g. "Add real events") and click **Commit**, then **Push**.
