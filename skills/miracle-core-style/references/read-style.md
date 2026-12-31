# Read the style

## With a browser tool

1. Open the page on a desktop size (1,280 pixels wide). If a cookie window opens, decline the optional cookies.
2. Run the text of `scripts/read-style.js` in the page. It reads the computed values and changes nothing.
3. Do the same for the second and the third page.
4. Take a screenshot of each page. Compare the numbers with what you see.

The result has these parts:

| Part | Use it for |
|---|---|
| `buttons` | The brand color, the shape and the text weight. The main action is the most important button, not the most frequent one. Filter chips and menu tabs are often more frequent |
| `backs`, `inks` | The page color, the panel color, the text colors. The number shows the area or the count of characters. A color such as `#6701e6 5%` is see-through. Do not use it as a brand color |
| `type.largest`, `type.h2` | The headline font. The H1 can be small, so check the largest text too |
| `type.body` | The body font and its size |
| `cards` | The corner radius and the shadow of the most frequent boxes |
| `fonts_loaded` | The weights that the site really has. If the weight of a headline is not in this list, use the nearest weight that is |
| `logos` | The logo with `home: true` at the top of the page. A `svg` has no address, and a `background` is a CSS image: see "Assets" in [blocks and assets](blocks-and-assets.md) |
| `variables`, `theme_color` | A second check only. A theme can have default colors that the page does not use |
| `sections` | The blocks of the site for `blocks.csv` |

## Without a browser tool

1. Get the HTML of the page and its CSS files with your web fetch tool or shell.
2. Find the rule of the main button, `body`, `h1` and `h2`. Follow each `var(--...)` to its value.
3. Ask the user for a screenshot of the home page. Check the colors against it.
4. Write "read from the CSS files" in the guide. Colors, fonts and buttons are usually correct. The line height and the page width can be wrong, because other rules can win.

The page check of DataForSEO cannot read computed styles (tested on 2026-12-31).

If the site blocks your tool, ask the user for a screenshot and for the brand color. Do not try to go around the block.

## Select the values

| Field | Rule (Miracle Core rules) |
|---|---|
| `color.brand` | The fill of the main action button. If it is black, white or grey, that is a valid brand color. Do not replace it with a brighter color from the page |
| `color.on_brand` | The text color of that button, as it is |
| `color.accent` | A second brand color that the site uses for marks or highlights. Leave it empty if there is none. The blocks do not use it, so write its use in `rules` |
| `color.text`, `color.soft` | The main text color, and the quieter one |
| `color.heading`, `font.heading.uppercase` | The color of H1 and H2 when it is not the text color. `true` when `transform` is `uppercase` |
| `color.back`, `color.panel` | The page color, and the light color of the panels |
| `font.heading`, `font.body` | The first family name that is not a system font. Leave out words such as "Variable" |
| `font.*.fallback` | A free font with a similar shape, when the brand font needs a paid license. It must have the letters of the market language |
| `size`, `shape`, `button` | The values that you read, as numbers in pixels. `shape.width` is the content width plus 40 for the side space |

- A gradient button: use its strongest color as `brand`. Write the gradient in the rules of the guide.
- 2 pages show different styles: the style of the newest or the most important page wins. Ask the user when it is not clear.
- Do not guess a missing value. Leave it out. The script then calculates it and marks it "calculated".

## Is there a clear style?

There is a clear style when all these points are true (Miracle Core rule):
1. One main button color for each job. A shop can have a second color for "Add to basket". Then the button of the content pages is `brand`, and the basket color is `accent`.
2. One or two font families, not more.
3. A logo that the user confirms as current.

- All 3 points are true: record the style. Do not offer a new design.
- Only the logo file is missing: record the style, and ask for the file. Do not offer a new design.
- Point 1 or 2 is missing: tell the user what is not clear. Then ask: "Complete this style, or see 2 or 3 new directions?"
