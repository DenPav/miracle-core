# Style directions

Use this only when there is no clear style, or when the user asks for a new one.

## Prepare

1. Keep what exists and what the user likes, for example the logo or one color.
2. Ask the user for 1 to 3 words about how the brand must feel, and for one thing that they do not want.
3. Read the segments and the main message in `core/`, if they exist.
4. Look at the home pages of 3 to 5 competitors. Write the main color and the font type of each one. Do not copy them. You need them to be different.

## Make the directions

Make 2 or 3 directions. Each one has a clear idea, not only another color:

| Part | Rule (Miracle Core rules) |
|---|---|
| Idea | One sentence that joins the business and its buyers. "Calm and exact, like a good workshop" is an idea. "Modern and clean" is not |
| Colors | One brand color, one page color, one text color, and an accent only when it has a job. The blocks do not use the accent. Write in `rules` where to use it. The brand color is clearly different from the 2 strongest competitors |
| Fonts | One or two families with a free license. Check that they have all letters of the market language, for example Polish, Greek, Cyrillic or Arabic. In a browser, measure each special letter with the font and 2 different fallback fonts. The same width in both cases: the font has the letter |
| Shape | Corners, buttons and shadow that fit the idea |
| Images | What to photograph or show, and what to avoid |

- The directions must be different in color, font and shape. 3 versions of one design are not 3 directions.
- Avoid the common default looks: a purple-blue gradient, the system font with round cards, or a cream page with a serif headline. Use such a look only when the brand has a reason for it.
- Do not make a logo. Use the name as text until the user has a logo. Offer a short brief for a designer.

## Show them

1. Write each direction to its own folder: `core/style/options/a/tokens.json`, then `b` and `c`.
2. Write `samples` in each `tokens.json`. The key is the text after `NEEDED:`, and the value is an example in the user's language. Write them at least for `hero`, `reasons`, `offer` and `last-call`. Tell the user that they are examples, not facts. Only the preview shows them.
3. Run the script for each folder. Correct each contrast warning, because a new style has no reason for low contrast.
4. Look at each preview yourself, on a desktop and a phone size. Improve what looks weak.
5. Show the user the previews, with the idea and the main risk of each one in 2 sentences. Recommend one.
6. The user can mix parts, for example "the colors of A with the fonts of B". Then `size` and `button` go with the fonts, and `shape` goes with the colors. Show the new preview before the user confirms.

Copy the selected direction to `core/style/tokens.json`. Keep the other folders. Write `origin: direction` in `style.md`.

A new style is a proposal for new pages. The rest of the site keeps the old look until the user changes it. Tell the user this before the choice.
