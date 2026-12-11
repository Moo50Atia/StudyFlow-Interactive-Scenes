# Cushing Syndrome: Confirmation and Source Localization

- Material: `L8EndocrineHyperfunctionoftheadrenalglandIMedicine`
- PDF source: `/home/moahmmed/Studyflow/Interactive-Seens-Material/L8 Endocrine Hyperfunction of the adrenal gland I (Medicine).pdf`
- StudyFlow prompt artifact: `/home/moahmmed/Studyflow/Interactive-Seens-Material/Generating/Materials/L8EndocrineHyperfunctionoftheadrenalglandIMedicine/dynamic_view_prompts.json`
- Custom system prompt: `/home/moahmmed/Studyflow/Google-Ai-studio-System-prompts`

## Objective
Distinguish biochemical confirmation from later source localization.

## Source facts (authoritative)
Lecture states first-line tests are 1-mg overnight dexamethasone suppression, elevated 24-hour urine cortisol, and elevated late-night salivary cortisol; at least 2 of 3 must be positive. A single random cortisol is not reliable. After confirmation, check ACTH: high suggests pituitary or ectopic source; low suggests adrenal tumor or hyperplasia. Treatment depends on etiology; unresectable adrenal tumors may be treated with ketoconazole or metyrapone.

## StudyFlow-generated scene idea
Scene Setup: A security checkpoint vault styled as a diagnostic portal featuring three distinct screening test modality terminals representing 24-hour urinary free cortisol, late-night salivary cortisol, and overnight dexamethasone suppression test. View Mode Toggle is set to Diagnostic, displaying clinical workflow panels. Interactions: Toggles labeled 'Apply Screening Test 1', 'Apply Screening Test 2', and 'Apply Screening Test 3' to activate individual diagnostic modalities; a button labeled 'Proceed to Source Localization'. Animation: Activating each toggle initiates a biochemical analysis sequence displaying cortisol level outputs on the terminal screens. If fewer than two tests are positive, the vault doors remain locked with a warning overlay correcting the misconception that a single positive test confirms Cushing syndrome. When at least two tests show positive results, the security vault doors unlock and swing open. Final State: Vault doors fully open with at least two positive screening test results displayed, enabling access to the source localization phase and confirming the diagnostic criteria for Cushing syndrome.

## Required investigations and boundaries
Let learners set each of the three screening results as positive/negative and see the count and whether the lecture’s 2-of-3 confirmation condition is met. Only after confirmation, let them select high or low ACTH and see the source branches above. Do not fabricate test values, thresholds, probabilities, or automatic patient diagnosis.

## Generation request
Generate one self-contained interactive browser scene from the supplied StudyFlow scene idea and source facts. Follow the supplied custom system prompt exactly. The source facts override any unsupported or conflicting details in the draft. Return exactly the required JSON package with `schema_version: 1` and three files named `index.html`, `styles.css`, and `script.js`. Keep all medical statements educational and source-bounded; do not turn the scene into patient-specific advice.
