# House rules for Claude

This is the new version of charlespcullen.com. The owner, Charlie, is a beginner.

## How to work
- Read `design-reference/BRIEF.md` before building or changing a page.
- Explain things in plain English. After each change, say how to check it and what should be on screen.
- Do one page or one section at a time, then stop and wait.
- Never commit, push or merge. Charlie does that in GitHub Desktop.
- Never add, edit or delete the CNAME file, or change domain settings. This repo IS the live site at charlespcullen.com: anything Charlie pushes goes public within minutes.
- Never put passwords, keys or private contact details in any file. This repo is public.

## How to build
- Plain HTML, CSS and a little JavaScript. No frameworks and no build step.
- The site must work when `index.html` is opened by double-clicking it.
- Links between files must be relative (`css/style.css`, never `/css/style.css`), so pages still work when double-clicked. Full `https://charlespcullen.com/...` addresses are only for link-preview tags, the canonical tag and `sitemap.xml`.
- One shared stylesheet: `css/style.css`. Keep the header and footer identical on every page.
- Things that change often live in simple lists in `data/` (events, partners, press, books), saved as `.js` files loaded with a normal script tag. Do not use fetch for them, because that fails when a page is opened by double-clicking.
- Design for phones first. Check at 375px wide and at 1440px wide.
- Text must be easy to read over photos. Every image needs alt text. Respect the reduced-motion setting.
- Compress photos to about 300 KB or less where possible.

## Truth rule
- Never invent results, dates, quotes, partners, press articles, numbers or biography.
- If a fact is missing, show a visible `[TO ADD: ...]` marker and list it at the end of the reply.
- The words in the design pictures are filler. Copy the look, never the claims.

## Voice
- Write all site text in the first person, as Charlie talking to the reader ("I race a Moth", "my partners"), including alt text.
