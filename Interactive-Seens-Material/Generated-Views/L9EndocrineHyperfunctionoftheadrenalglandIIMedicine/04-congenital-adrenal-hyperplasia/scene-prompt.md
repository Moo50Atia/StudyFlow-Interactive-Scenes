# Congenital Adrenal Hyperplasia: Pathway and Workup

- Material: `L9EndocrineHyperfunctionoftheadrenalglandIIMedicine`
- PDF source: `/home/moahmmed/Studyflow/Interactive-Seens-Material/L9 Endocrine Hyperfunction of the adrenal gland II (Medicine).pdf`
- StudyFlow prompt artifact: `/home/moahmmed/Studyflow/Interactive-Seens-Material/Generating/Materials/L9EndocrineHyperfunctionoftheadrenalglandIIMedicine/dynamic_view_prompts.json`
- Custom system prompt: `/home/moahmmed/Studyflow/Google-Ai-studio-System-prompts`

## Objective
Explain the lecture’s high-level relationship between enzyme deficiency, cortisol synthesis, and adrenal androgen excess, then inspect listed evaluation and treatment.

## Source facts (authoritative)
CAH is described as the most common adrenal disorder of infancy and childhood, associated with increased adrenal androgen production due to enzymatic defects. It results from autosomal recessive mutations causing deficiencies of enzymes needed for cortisol synthesis. The source diagram names mineralocorticoid, glucocorticoid, and sex-hormone branches but OCR does not reliably recover every enzyme label. Consider CAH in infants with failure to thrive, especially with acute adrenal insufficiency, salt wasting, or hypertension. Listed tests: serum testosterone, androstenedione, DHEA, 17-hydroxyprogesterone, urinary 17-ketosteroid, and pregnanetriol. Treatment listed: glucocorticoid (hydrocortisone) replacement.

## StudyFlow-generated scene idea
Scene Setup: A 3D interactive process view of the adrenal cortex assembly line featuring Cholesterol raw material, Adrenal cortex zones (Zona Glomerulosa, Fasciculata, Reticularis), Enzymatic workstation operators (CYP11A1, CYP21A2, CYP11B1, CYP11B2, CYP17A1), and three parallel pathway tracks (Mineralocorticoid, Glucocorticoid, Sex steroid). View Mode Toggle active for Chemical (molecular transformations), Mechanical (cellular compartmentalization between mitochondria and ER), and Diagnostic (clinical manifestations of enzymatic blocks like congenital adrenal hyperplasia). Interactions: Slider for 'Enzymatic Activity Rate', Toggle for 'Highlight Pathway', Button for 'Reset Assembly Line'. Animation: Cholesterol flows through specific zone workstations where enzyme operators catalytically modify the steroid core step-by-step down the respective tracks. Final State: Visualizes how specific enzymatic workstations direct cholesterol traffic into distinct hormone products, correcting the misconception that hormones are synthesized via random mixing rather than strict, compartmentalized enzymatic cascades.

## Required investigations and boundaries
Use a qualitative pathway with the three source-named hormone branches. Show enzyme deficiency in cortisol synthesis as a source-stated category and androgen excess as the stated association, but do not name specific enzyme blocks or simulate quantitative pathway flux. Add selectable source-listed clinical considerations/tests and the stated treatment. Label OCR-limited pathway detail.

## Generation request
Generate one self-contained interactive browser scene from the supplied StudyFlow scene idea and source facts. Follow the supplied custom system prompt exactly. The source facts override any unsupported or conflicting details in the draft. Return exactly the required JSON package with `schema_version: 1` and three files named `index.html`, `styles.css`, and `script.js`. Keep all medical statements educational and source-bounded; do not turn the scene into patient-specific advice.
