# Generated adrenal lecture views

Seven self-contained browser scenes were generated with the project’s custom scene system prompt at [`Google-Ai-studio-System-prompts`](../../Google-Ai-studio-System-prompts). Each scene folder contains `index.html`, `styles.css`, `script.js`, the synchronized three-file JSON package `ai-package.json`, and the exact input prompt `scene-prompt.md`.

## Source materials and StudyFlow prompt outputs

- L8 PDF: [`L8 Endocrine Hyperfunction of the adrenal gland I (Medicine).pdf`](../L8%20Endocrine%20Hyperfunction%20of%20the%20adrenal%20gland%20I%20(Medicine).pdf)
- L8 StudyFlow prompts: [`dynamic_view_prompts.json`](../Generating/Materials/L8EndocrineHyperfunctionoftheadrenalglandIMedicine/dynamic_view_prompts.json)
- L9 PDF: [`L9 Endocrine Hyperfunction of the adrenal gland II (Medicine).pdf`](../L9%20Endocrine%20Hyperfunction%20of%20the%20adrenal%20gland%20II%20(Medicine).pdf)
- L9 StudyFlow prompts: [`dynamic_view_prompts.json`](../Generating/Materials/L9EndocrineHyperfunctionoftheadrenalglandIIMedicine/dynamic_view_prompts.json)

The pipeline produced 10 L8 and 7 L9 prompt entries, but many were duplicate cache results. After deduplication, the generated pipeline artifacts contained two unique L8 scene ideas and one unique L9 idea. The L9 generated lesson labels also did not consistently match the PDF’s topics. The scenes use those unique ideas where they fit and add source-grounded coverage for the remaining lecture objectives. The PDF’s extracted text is authoritative wherever an intermediate prompt or section disagrees with it.

## L8 scenes

1. [`01-adrenal-zones`](L8EndocrineHyperfunctionoftheadrenalglandIMedicine/01-adrenal-zones/) — adrenal regions and zone-specific hormones.
2. [`02-cushing-diagnosis`](L8EndocrineHyperfunctionoftheadrenalglandIMedicine/02-cushing-diagnosis/) — first-line confirmation tests and ACTH source localization.
3. [`03-cushing-findings`](L8EndocrineHyperfunctionoftheadrenalglandIMedicine/03-cushing-findings/) — selectable lecture-listed clinical findings.

## L9 scenes

1. [`01-aldosterone-primary-secondary`](L9EndocrineHyperfunctionoftheadrenalglandIIMedicine/01-aldosterone-primary-secondary/) — primary and secondary hyperaldosteronism.
2. [`02-hyperaldosteronism-diagnosis-treatment`](L9EndocrineHyperfunctionoftheadrenalglandIIMedicine/02-hyperaldosteronism-diagnosis-treatment/) — renin, imaging, venous sampling, and lecture-listed management branches.
3. [`03-adrenal-androgen-excess`](L9EndocrineHyperfunctionoftheadrenalglandIIMedicine/03-adrenal-androgen-excess/) — lecture-listed presentations by age stage and sex.
4. [`04-congenital-adrenal-hyperplasia`](L9EndocrineHyperfunctionoftheadrenalglandIIMedicine/04-congenital-adrenal-hyperplasia/) — qualitative CAH pathway, evaluation, and treatment.

The L9 CAH slide’s enzyme labels were not reliably recoverable by OCR, so that scene deliberately avoids naming specific enzyme blocks or showing quantitative pathway flux.

## Verification status

All seven packages were checked for the required three-file schema, synchronized package contents, local stylesheet/script references, reduced-motion CSS, and valid JavaScript syntax. Each scene loaded in a local browser and its main interaction was exercised. This was a browser smoke check, not a full E2E suite or medical qualification review.
