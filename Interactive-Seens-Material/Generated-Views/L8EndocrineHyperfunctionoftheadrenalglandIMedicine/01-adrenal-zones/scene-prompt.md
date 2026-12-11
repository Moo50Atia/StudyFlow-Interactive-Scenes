# Adrenal Gland Zones and Hormones

- Material: `L8EndocrineHyperfunctionoftheadrenalglandIMedicine`
- PDF source: `/home/moahmmed/Studyflow/Interactive-Seens-Material/L8 Endocrine Hyperfunction of the adrenal gland I (Medicine).pdf`
- StudyFlow prompt artifact: `/home/moahmmed/Studyflow/Interactive-Seens-Material/Generating/Materials/L8EndocrineHyperfunctionoftheadrenalglandIMedicine/dynamic_view_prompts.json`
- Custom system prompt: `/home/moahmmed/Studyflow/Google-Ai-studio-System-prompts`

## Objective
Map the adrenal gland structure to the hormone products identified in the lecture.

## Source facts (authoritative)
The adrenal gland has cortex and medulla. Cortex zones from outer to inner: zona glomerulosa (aldosterone), zona fasciculata (cortisol), zona reticularis (adrenal androgens). The medulla produces epinephrine and norepinephrine. The lecture notes ACTH and angiotensin II/K+ controls for selected zones, but do not add detailed mechanisms beyond the slide.

## StudyFlow-generated scene idea
Scene Setup: A detailed 3D cross-section of the adrenal gland showing the distinct outer cortex and inner medulla, with sub-layers of the cortex (zona glomerulosa, zona fasciculata, zona reticularis) clearly defined. Includes floating cholesterol molecules, synthesized hormone outputs (aldosterone, cortisol, androgens, catecholamines), and a View Mode Toggle for Anatomical, Hormonal/Chemical, and Functional perspectives.
Interactions: Slider to control zoom level into specific cortex zones, toggle to highlight specific hormone synthesis pathways, and a button to trigger the hormone synthesis simulation from cholesterol.
Animation: The simulation begins with cholesterol molecules entering the respective zones. In zona glomerulosa, enzymatic conversion produces aldosterone; in zona fasciculata, cortisol; in zona reticularis, androgens; and in the medulla, catecholamines. Visualizing the pathway toggles highlights the receptor-binding and biochemical cascades.
Final State: The user clearly distinguishes between the structural anatomy and the specific endocrine outputs of each adrenal zone, correcting the misconception that the entire gland produces uniform hormones.

## Required investigations and boundaries
Select each anatomical region and compare its named output; switch between anatomy and hormone perspectives while preserving selection. Do not simulate molecular pathways or receptor binding. No invented quantities or rates.

## Generation request
Generate one self-contained interactive browser scene from the supplied StudyFlow scene idea and source facts. Follow the supplied custom system prompt exactly. The source facts override any unsupported or conflicting details in the draft. Return exactly the required JSON package with `schema_version: 1` and three files named `index.html`, `styles.css`, and `script.js`. Keep all medical statements educational and source-bounded; do not turn the scene into patient-specific advice.
