# Named styles

Twenty named visual styles live in `styles.json` next to this file, the same twenty as theaigent.co/styles. Each entry has `number`, `name`, `summary` and `prompt`.

## When the user names a style

- The user says a style by name or number ("Minimalism", "style 14", "the Swiss one"), or asks for "one of the 20 looks".
- Read `styles.json` and take that entry. Never ask the user to copy a prompt from a web page.
- Replace `[subject]` with the subject from the brief, in the user's words.
- Use the filled prompt as the direction for images and visuals. For a page, carry the style's palette, texture and mood into the design direction; the system's own layout, type and QA rules still apply.
- If the name matches no entry, show the closest two names and ask which one.
