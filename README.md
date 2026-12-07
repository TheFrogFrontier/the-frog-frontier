# The Frog Frontier website

A small static site: no build step and no framework. Cloudflare Pages serves the
`public` folder as it is.

```
the-frog-frontier/
├── public/                      everything Cloudflare serves
│   ├── index.html               the home page
│   ├── site.css                 the whole design: brand tokens, components, layout
│   ├── field-notes/             Field Notes: a list page plus one folder per note
│   ├── check-your-inbox/        page shown right after someone signs up
│   ├── assets/                  frog, leaves, grain texture, icons, social image
│   ├── fonts/                   Fredoka, Sriracha, Neucha (+ their licenses)
│   ├── sitemap.xml, robots.txt  help search engines and AI tools find every page
│   ├── _headers                 caching and search-engine rules, read by Cloudflare
│   └── _redirects               old addresses (coloring pages, /posts/) forwarded to new ones
├── tools/                       never published
│   ├── brand-kit/               the November 2026 brand kit, kept as the reference
│   └── build-single-file.py     regenerates index-standalone.html
├── index-standalone.html        the home page as one file, everything inlined
├── CLOUDFLARE.md                deploying and the custom domain
└── README.md
```

## The design

The site follows the brand kit in `tools/brand-kit/` (read its `README.md` first):
a risograph print look in four inks on cream paper.

- `public/site.css` starts with the kit's `tokens.css` and `components/bundle.css`,
  copied in unchanged, then adds the page layout. Change a brand color or font in
  the tokens at the top and it changes everywhere.
- Text is only ever `ink` or `teal`. Teal is for 24px and larger. Yellow, green and
  pink are never text colors, apart from the one pink Stamp.
- Overlapping inks mix because each shape uses `mix-blend-mode: multiply`. Don't
  swap that for a hand-picked color.
- No gradients, soft shadows, pure white or dark mode. Depth is the hard pink or
  yellow offset only.
- One Stamp per page at most. The home page uses its one on the signup panel.
- Fonts are served from `/fonts`, not Google's CDN, so the page doesn't depend on a
  third party. They are subsetted to Latin characters; accented or non-Latin text
  would need them regenerated.

### Product pictures

Each printable card shows its Etsy listing photo, saved square in `public/assets/`
as `printable-handbook.webp`, `-log`, `-labels`, `-kit` and `-bundle` (800 px). The
ornament card uses `ornaments-trio.webp`. The gift guide's picks from other shops use small
illustrations, `pick-*.webp`, as stand-ins until there are real photos to swap in. Larger copies are in `tools/`. To change a
picture, replace the file under a new name and update the `<img>` in `index.html`,
because images are cached for a week.

## Editing content

Everything is in `public/index.html`.

**Printables.** Each printable is one `<li>` in the Printables section, with its name,
script note, description, price and Etsy link. Prices are typed into the page, so
when you change a price on Etsy, change it here too. The "instead of $15" and
"Save $3" lines on the two bundles are worked out from the single-item prices.

**3D files.** Both are marked "In the works". When one is ready, add a price and
swap its "Notify me" button for a "Buy on Etsy" button; a comment in the card shows
where.

**Small frogs.** The section near the top (`id="handmade"`, where the "Shop" link
lands) has two cards: the Frog Stitch Markers and the Christmas Tree Frogs ornament
set, each with its price and Etsy link. When the season is over or the set sells out, delete
that `<section id="handmade">` and the "Handmade" link in the top bar, or swap in the
next handmade piece.

**Videos.** Each video is one `<li>` in the Videos section. To add one, copy the
existing block and put the 11-character YouTube ID (the part after `watch?v=`) in
both `data-yt` and the thumbnail address, then update the `aria-label`, heading and
blurb. The player only loads when someone presses play.

**Signup form.** It sends signups to Buttondown, at
`https://buttondown.com/api/emails/embed-subscribe/thefrogfrontier` (the
`data-list-action` on the form, found by searching for `FORM_ACTION`). To switch to
another list, paste its form address there; Kit addresses work too. In Buttondown,
set "after subscribing" to `https://thefrogfrontier.com/check-your-inbox/` and
"after confirming" to the home page, `https://thefrogfrontier.com/`.

**Email address.** `hello@thefrogfrontier.com` appears three times in
`index.html`; replace it if that isn't a real inbox.

## Field Notes

Field Notes are the site's articles: gift guides, care guides and the like. Each
note is its own folder with an `index.html`, so its address is
`thefrogfrontier.com/field-notes/<folder-name>/`. So far there are three:
`field-notes/gifts-for-frog-lovers/`, `field-notes/before-getting-a-dumpy-tree-frog/` and
`field-notes/25-dumpy-tree-frog-facts/`. The last is a Christmas countdown: each fact shows from its
date in December 2026 onward, and all 25 stay open after Christmas.

To add a note:

1. Copy the `gifts-for-frog-lovers` folder, rename it (lowercase, hyphens), and
   rewrite the text inside. Keep the shape: each heading is a question people
   search for, and the first sentence under it answers it directly.
2. Update the block of `application/ld+json` near the top to match: the headline,
   description, dates and address, and the questions and answers in the FAQ part.
   Search engines and AI answer tools read this, so it must say the same as the page.
3. Add the note to the top of the list in `field-notes/index.html`.
4. Add its address to `sitemap.xml`.

## The standalone copy

`index-standalone.html` is the home page with the stylesheet, fonts and images
inlined, for emailing or opening straight off a computer. It does not update
itself. After editing the home page or `site.css`:

```
python3 tools/build-single-file.py
```
