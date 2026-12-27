# Edit A1 Reading and Writing practice

Edit [src/data/a1-exam-reading-writing.json](../src/data/a1-exam-reading-writing.json) on GitHub. The existing tasks are working examples; add your own objects to the corresponding array. No React changes are needed for ordinary content edits.

## Reading (Lesen)

- `topic`: optional short heading displayed above the passage.
- `paragraph`: German reading text; use `\n` in a JSON string for line breaks.
- `question`: the German question.
- `options`: at least two answer strings in the displayed order.
- `correct`: the zero-based index of the right option (0 for the first option, 1 for the second).
- `explanation`: feedback shown after the answer.

## Writing (Schreiben)

- `topic`: optional short heading.
- `paragraph`: optional German context text, displayed above the instructions.
- `question`: the writing instructions.
- `model`: array of model-answer lines.
- `checks`: array of self-check criteria.
- `fields`: optional array of form-field labels. Omit it for the normal writing textarea.

Use double quotes, commas between objects, and no trailing commas. Keep the existing top-level `reading` and `writing` arrays. The same drills are available in Goethe and telc exam prep. Listening, speaking, and access restrictions are unchanged.

Validate changes with `node --test src/examContent.test.js`. After merging content changes, update the VPS checkout and restart the existing billing/content service so the newer protected exam resource is served. The frontend also needs rebuilding when the component is changed (for example, this initial migration). No production deployment is performed by editing the JSON alone.
