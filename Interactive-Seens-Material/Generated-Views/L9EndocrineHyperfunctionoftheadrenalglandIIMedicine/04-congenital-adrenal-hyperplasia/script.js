document.addEventListener('DOMContentLoaded', () => {
    // View Mode Switching
    const modeButtons = document.querySelectorAll('.mode-btn');
    const viewSections = document.querySelectorAll('.view-section');

    modeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetMode = btn.getAttribute('data-mode');
            
            modeButtons.forEach(b => {
                const active = b === btn;
                b.classList.toggle('active', active);
                b.setAttribute('aria-pressed', String(active));
            });

            viewSections.forEach(sec => {
                sec.classList.remove('active');
                if (sec.id === `${targetMode}-view`) {
                    sec.classList.add('active');
                }
            });
        });
    });

    // Pathway Interaction
    const enzymeStatusSelect = document.getElementById('enzyme-status-select');
    const resetPathwayBtn = document.getElementById('reset-pathway-btn');
    const cortisolEnzymeBox = document.getElementById('cortisol-enzyme-box');
    const cortisolProductBox = document.getElementById('cortisol-product-box');
    const cortisolStatusText = document.getElementById('cortisol-status-text');
    const androgenProductBox = document.getElementById('androgen-product-box');
    const androgenStatusText = document.getElementById('androgen-status-text');
    const feedbackBanner = document.getElementById('pathway-feedback-banner');

    function updatePathwayState(status) {
        if (status === 'blocked') {
            cortisolEnzymeBox.classList.add('blocked');
            cortisolEnzymeBox.querySelector('span').textContent = 'Source-described enzyme deficiency';
            cortisolProductBox.classList.add('blocked');
            cortisolStatusText.textContent = 'Deficient Cortisol Synthesis';

            androgenProductBox.classList.add('elevated');
            androgenStatusText.textContent = 'Increased adrenal androgen production (source-stated association)';

            feedbackBanner.className = 'feedback-banner blocked';
            feedbackBanner.querySelector('h3').textContent = 'Congenital Adrenal Hyperplasia (CAH) Active';
            feedbackBanner.querySelector('p').textContent = 'The lecture associates autosomal recessive enzyme deficiencies needed for cortisol synthesis with increased adrenal androgen production. This diagram is qualitative; the source does not specify a quantitative pathway or individual enzyme block.';
        } else {
            cortisolEnzymeBox.classList.remove('blocked');
            cortisolEnzymeBox.querySelector('span').textContent = 'Enzymes Needed for Cortisol Synthesis';
            cortisolProductBox.classList.remove('blocked');
            cortisolStatusText.textContent = 'No deficiency selected';

            androgenProductBox.classList.remove('elevated');
            androgenStatusText.textContent = 'No excess selected';

            feedbackBanner.className = 'feedback-banner normal';
            feedbackBanner.querySelector('h3').textContent = 'Starting View: No Deficiency Selected';
            feedbackBanner.querySelector('p').textContent = 'Use the control to inspect the qualitative relationship stated in the lecture. No normal hormone levels or pathway rates are modeled.';
        }
    }

    enzymeStatusSelect.addEventListener('change', (e) => {
        updatePathwayState(e.target.value);
    });

    resetPathwayBtn.addEventListener('click', () => {
        enzymeStatusSelect.value = 'normal';
        updatePathwayState('normal');
        modeButtons.forEach((b, i) => {
            const active = i === 0;
            b.classList.toggle('active', active);
            b.setAttribute('aria-pressed', String(active));
        });
        viewSections.forEach((sec, i) => sec.classList.toggle('active', i === 0));
        testItems.forEach((item, i) => item.classList.toggle('active', i === 0));
        detailTitle.textContent = '17-Hydroxyprogesterone (17-OHP)';
        detailDesc.textContent = 'Listed in the lecture for evaluation; no threshold or result interpretation is provided in the source text.';
    });

    // Diagnostic Test Inspection
    const testItems = document.querySelectorAll('.test-item');
    const detailTitle = document.getElementById('detail-title');
    const detailDesc = document.getElementById('detail-desc');

    const testData = {
        '17ohp': {
            title: '17-Hydroxyprogesterone (17-OHP)',
            desc: 'Listed in the lecture for evaluation; no threshold or result interpretation is provided in the source text.'
        },
        'testosterone': {
            title: 'Serum Testosterone',
            desc: 'Listed in the lecture for evaluation; no threshold or result interpretation is provided in the source text.' 
        },
        'androstenedione': {
            title: 'Androstenedione',
            desc: 'Listed in the lecture for evaluation; no threshold or result interpretation is provided in the source text.'
        },
        'dhea': {
            title: 'Dehydroepiandrosterone (DHEA)',
            desc: 'Listed in the lecture for evaluation; no threshold or result interpretation is provided in the source text.'
        },
        'ketosteroid': {
            title: 'Urinary 17-Ketosteroids',
            desc: 'Listed in the lecture for evaluation; no threshold or result interpretation is provided in the source text.'
        },
        'pregnanetriol': {
            title: 'Pregnanetriol',
            desc: 'Listed in the lecture for evaluation; no threshold or result interpretation is provided in the source text.'
        }
    };

    testItems.forEach(item => {
        item.addEventListener('click', () => {
            testItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const testKey = item.getAttribute('data-test');
            const data = testData[testKey];
            if (data) {
                detailTitle.textContent = data.title;
                detailDesc.textContent = data.desc;
            }
        });
    });
});
