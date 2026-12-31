# Blocks and assets

## The blocks

The script makes 14 blocks. Each one is a plain HTML file that uses `tokens.css`.

| Block | Job |
|---|---|
| `header` | Brand and one contact, without a menu |
| `hero` | Promise, for whom, main action, image |
| `hero-form` | The same with a short form |
| `reasons` | 3 facts that make the difference |
| `image-text` | One thing explained with a real image |
| `numbers` | 3 true numbers with their source |
| `quotes` | Real reviews with permission |
| `steps` | What happens after the click |
| `comparison` | Table against the alternative |
| `offer` | What is included, and the price |
| `products` | 3 products with photo, name, price and link |
| `faq` | Answers to objections |
| `last-call` | The same offer and action again |
| `footer` | Company and legal links |

- All rules are inside the class `mb`. So the blocks do not change the rest of a site.
- Each text to write has the mark `[NEEDED: ...]`. A page with this mark is not ready.
- The blocks have no script and load nothing from other servers.
- A form needs an address (`action`). The user gives it. The form has the ID `mb-form`. So a button on the same page can use `#mb-form` as its link.
- Put the blocks in a full-width section of the CMS when it has one. Else a colored panel is only as wide as the text.
- `hero-form` does not measure conversions and does not save the click ID of an ad. For a page for ads, use the form of `ppc-landing` (Miracle Paid Search) with the brand colors and fonts.
- Never change a block file by hand. Change `tokens.json` and run the script. For one page, copy the block first.

Join blocks to one page that works alone:

```bash
node <skill folder>/scripts/build-style.mjs --dir .marketing/core/style --page header,hero,reasons,steps,faq,last-call,footer --out page.html
```

- The page has `noindex`. Add `--index` only for a page that search engines must show.
- The script does not replace a file that exists.
- The page shows the fallback font. For a font from Google Fonts, ask the user: "Load the font from Google? The browser of each visitor then contacts Google." After a yes, add `--fonts`. After a no, or for another font, ask for the font files and a license for the web. Then add `@font-face` with the addresses on the own site. On another domain, the browser can block the files.

## Blocks of the site

The page of a user must look like the rest of the site. So a block of the CMS is often better than new HTML.

1. Read `cms` in `business.md` and the guide in [CMS guides](_shared/cms/). If the file does not exist, look for signs of the system in the HTML, for example `wp-json` (WordPress) or `cdn.shopify.com` (Shopify). Without a sign, ask the user.
2. Look at `sections` of the pages that you read. If the CMS is connected, list its blocks, sections, patterns or components too.
3. Write one row in `core/style/blocks.csv` for each of the 14 blocks:
   - the name of the CMS block, in the words of the CMS;
   - one live page that shows it;
   - `fit`: `yes`, `partly` or `none`.
4. For `none`, the page skills use the HTML block, when the CMS accepts HTML.

If the business has no site or no CMS, write `none` in all rows.

Not every site can take the HTML. Never add the blocks to the live site in this skill.

## Assets

Save files in `core/style/assets/`, and write one row for each file in `assets.csv`.

1. The best source is a file from the user. Ask for the logo as SVG, or as PNG with a transparent background.
2. Else take the logo from the header of the user's own site:
   - An `img`: download the file. Use the largest version.
   - A `background`: the logo is a CSS background image. Download the file of `src`.
   - An inline `svg`: save the element as a file. Add `xmlns="http://www.w3.org/2000/svg"`. Replace `currentColor` with the color that you see. If it uses parts of another file (`<use href=...>`), ask the user for the file.
3. Open each file and look at it. An error page or a white logo on a white page is a common mistake.
4. Save the version for dark backgrounds as `file_on_dark`, only when the site or the user has one.
5. Save the site icon if it is 180 pixels or larger.
6. Save up to 10 images, only when the user approves each one and has the right to use it. Stock photos can have a license for one use only.

The script stops when an SVG has a script. Ask the user for a clean file, or use a PNG.

### Fonts

Do not save font files. Write in `tokens.json` for each font:
- `source`: `Google Fonts`, `Adobe Fonts`, the name of the foundry, or `unknown`;
- `license`: for example `OFL`, `paid`, or `unknown`;
- `fallback` and `fallback_source`: a free font with a similar shape, for example from `Google Fonts`;
- `fallback_weight`: only for a headline font that has the weight in its name. Example: "Brandon Text Bold" uses the weight 400, but its fallback needs 700.

When the site already loads the font, new pages in the CMS have it too. A separate HTML page does not have it.

## Give it to the user

Say in a few lines what the user can do now:
- "Open `preview.html` to see your style and all blocks."
- "Give `core/style.md` and the folder `core/style/` to a designer or developer. `start-page.html` is the first file to open."
- "Ask me for a page from these blocks."
- "Miracle SEO and Miracle Paid Search use this style for new pages."
