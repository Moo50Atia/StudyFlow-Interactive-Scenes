document.addEventListener('DOMContentLoaded', () => {
    const state = {
        currentCase: 'primary',
        isCompareMode: false
    };

    const casesData = {
        primary: {
            title: "Primary Aldosteronism (Conn's Syndrome)",
            stimulusBadge: "Intra-adrenal Stimulus",
            stimulusClass: "badge primary-badge",
            reninBadge: "Measure plasma renin",
            reninClass: "badge neutral-badge",
            description: "The stimulus for excessive aldosterone production is within the adrenal gland (Conn's syndrome). The lecture says plasma renin estimation is essential for distinguishing primary from secondary disease; it does not provide a cutoff here.",
            causesTitle: "Listed Causes / Mechanisms:",
            causes: [
                "Unilateral adrenal adenoma (70% of cases)",
                "Bilateral adrenal hyperplasia (30% of cases)"
            ],
            chain: [
                "Lecture distinction: the stimulus for excessive aldosterone production is within the adrenal gland",
                "Primary causes listed: unilateral adrenal adenoma (~70%) or bilateral hyperplasia (~30%)",
                "Aldosterone reabsorbs sodium and excretes potassium and acid (H+)",
                "The lecture says plasma renin estimation is essential for distinguishing primary from secondary; no primary renin result or cutoff is stated in the extracted text"
            ],
            manifestations: [
                { title: "Sodium Retention", desc: "Leads directly to systemic hypertension." },
                { title: "Hypokalemia", desc: "Causes muscle weakness, arrhythmias, apathy, and intestinal atony." },
                { title: "Acid-Base / Other", desc: "The lecture lists acid (H+) excretion; alkalotic tetany and edema are rare." }
            ]
        },
        secondary: {
            title: "Secondary Aldosteronism",
            stimulusBadge: "Extra-adrenal Stimulus",
            stimulusClass: "badge secondary-badge",
            reninBadge: "Elevated Renin Level",
            reninClass: "badge high-badge",
            description: "The stimulus is extra-adrenal, driven by low effective circulating volume leading to elevated renin.",
            causesTitle: "Listed Causes & Examples:",
            causes: [
                "Renal artery stenosis (low blood flow into JG cells)",
                "Cirrhosis (effective arterial hypovolemia)",
                "Congestive Heart Failure (CHF)"
            ],
            chain: [
                "Lecture distinction: the stimulus is extra-adrenal",
                "Low effective circulating volume is associated with elevated renin",
                "Listed examples: renal artery stenosis, cirrhosis, and congestive heart failure",
                "Aldosterone reabsorbs sodium and excretes potassium and acid (H+)"
            ],
            manifestations: [
                { title: "Sodium Retention", desc: "Sodium retention causes hypertension, as stated in the lecture." },
                { title: "Hypokalemia", desc: "The lecture lists hypokalemia among the manifestations of aldosterone excess." },
                { title: "Clinical Context", desc: "Seen in conditions with compromised effective arterial volume (RAS, cirrhosis, CHF)." }
            ]
        },
        licorice: {
            title: "Black Licorice Mimic",
            stimulusBadge: "Lecture-listed mimic",
            stimulusClass: "badge licorice-badge",
            reninBadge: "Mechanism not specified",
            reninClass: "badge neutral-badge",
            description: "The lecture says excessive black licorice ingestion can mimic aldosterone-like effects; it does not describe a molecular mechanism or lab pattern.",
            causesTitle: "Lecture Note:",
            causes: ["Excessive black licorice ingestion can mimic the aldosterone effect."],
            chain: [
                "Starting condition: excessive black licorice ingestion",
                "Source statement: licorice has aldosterone-like qualities",
                "The slide does not specify a mechanism or laboratory pattern"
            ],
            manifestations: [
                { title: "Mimicry", desc: "The lecture identifies aldosterone-like qualities without specifying further findings." }
            ]
        }
    };

    const btnPrimary = document.getElementById('btn-primary');
    const btnSecondary = document.getElementById('btn-secondary');
    const btnLicorice = document.getElementById('btn-licorice');
    const btnReset = document.getElementById('btn-reset');
    const btnToggleCompare = document.getElementById('btn-toggle-compare');

    const singleView = document.getElementById('single-view');
    const compareView = document.getElementById('compare-view');

    const caseTitle = document.getElementById('case-title');
    const stimulusBadge = document.getElementById('stimulus-badge');
    const reninBadge = document.getElementById('renin-badge');
    const caseDescription = document.getElementById('case-description');
    const causesUl = document.getElementById('causes-ul');
    const chainFlow = document.getElementById('chain-flow');
    const manifestationsGrid = document.getElementById('manifestations-grid');

    function updateView() {
        const data = casesData[state.currentCase];

        // Update active buttons
        document.querySelectorAll('.case-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById(`btn-${state.currentCase}`).classList.add('active');

        if (state.isCompareMode) {
            singleView.classList.add('hidden');
            compareView.classList.remove('hidden');
            btnToggleCompare.textContent = "Single Case View";
        } else {
            compareView.classList.add('hidden');
            singleView.classList.remove('hidden');
            btnToggleCompare.textContent = "Side-by-Side Comparison";

            // Populate single view elements
            caseTitle.textContent = data.title;
            stimulusBadge.textContent = data.stimulusBadge;
            stimulusBadge.className = data.stimulusClass;
            reninBadge.textContent = data.reninBadge;
            reninBadge.className = data.reninClass;
            caseDescription.textContent = data.description;

            causesUl.innerHTML = '';
            data.causes.forEach(cause => {
                const li = document.createElement('li');
                li.textContent = cause;
                causesUl.appendChild(li);
            });

            chainFlow.innerHTML = '';
            data.chain.forEach((stepText, idx) => {
                const stepDiv = document.createElement('div');
                stepDiv.className = 'chain-step';
                stepDiv.innerHTML = `
                    <div class="step-num">${idx + 1}</div>
                    <div class="step-text">${stepText}</div>
                `;
                chainFlow.appendChild(stepDiv);
            });

            manifestationsGrid.innerHTML = '';
            data.manifestations.forEach(m => {
                const mDiv = document.createElement('div');
                mDiv.className = 'manifestation-item';
                mDiv.innerHTML = `
                    <strong>${m.title}</strong>
                    <p>${m.desc}</p>
                `;
                manifestationsGrid.appendChild(mDiv);
            });
        }
    }

    btnPrimary.addEventListener('click', () => {
        state.currentCase = 'primary';
        updateView();
    });

    btnSecondary.addEventListener('click', () => {
        state.currentCase = 'secondary';
        updateView();
    });

    btnLicorice.addEventListener('click', () => {
        state.currentCase = 'licorice';
        updateView();
    });

    btnToggleCompare.addEventListener('click', () => {
        state.isCompareMode = !state.isCompareMode;
        updateView();
    });

    btnReset.addEventListener('click', () => {
        state.currentCase = 'primary';
        state.isCompareMode = false;
        updateView();
    });

    // Initial render
    updateView();
});