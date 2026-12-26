# Zunera website (eatzunera.com)

A static website built on the Zunera Design System. No frameworks, no dependencies.
The `site/` folder is the finished website: upload its contents to any host.

## Preview on your computer

```bash
node serve.js
```

Then open http://localhost:4173

## Change something

| I want to change | Edit this | Then |
| --- | --- | --- |
| A product (name, copy, origin, pack sizes, taste, Amazon listing) | `content/products.json` | `node build.js` |
| A recipe | `content/recipes.json` | `node build.js` |
| Phone, WhatsApp, email, address, Instagram, menu, process steps | `content/site.json` | `node build.js` |
| Wording on a page | `templates/pages.js` | `node build.js` |
| Header, footer, page head | `templates/layout.js` | `node build.js` |
| Colours, fonts, spacing | `site/css/styles.css` (tokens at the top) | `node build.js` |
| Behaviour (menu, date finder, forms, search) | `site/js/main.js` | `node build.js` |

In headings, put `*stars*` around the one word that should appear in serif italic.
Every push to `main` publishes the site; it also rebuilds each morning to pick up new Instagram posts.

### Add a product

Copy a block in `content/products.json`, give it a new `slug`, and build. It gets a page and appears in
the range, footer, trade table, enquiry form and search. Notes on the fields:

- `bite` (`soft`, `chewy`, `firm`) and `sweet` (`light`, `balanced`, `rich`) drive the date finder. Dates only.
- `origin` and `sizes` may be empty when they are not confirmed.
- `amazon`: the "Buy on Amazon" button appears only when this is a real listing (`/dp/...` or `amzn...`), not a search.
- Name it in at least one recipe, or the build prints a warning.

### Photos

Product photos go in `site/assets/img/products/`: `<slug>.webp` (640 x 800), `<slug>-sm.webp` (360 wide),
`<slug>-wide.webp` (up to 1080 wide, for phones) and `<slug>.jpg` (1200 x 630, used when a page is shared).
A 240 x 240 close-up of the fruit in `site/assets/img/swatches/<slug>.webp` is used in the date finder.
Without a photo a product shows a sand panel with the carton's painted leaves.
Still to photograph: Sukkari Mufatal, Sufri and in-shell walnuts.

## Design

The 2026 bulk carton is the master: sand board, olive ink, Poppins with one Playfair italic word per heading,
painted botanicals only on sand or cream and never under text, warm photography.

## How ordering and the forms work

There is no checkout and no backend. "Order on WhatsApp" and the forms open WhatsApp (or the visitor's email app)
with the message already written, addressed to the number and email in `content/site.json`. Nothing is stored.
