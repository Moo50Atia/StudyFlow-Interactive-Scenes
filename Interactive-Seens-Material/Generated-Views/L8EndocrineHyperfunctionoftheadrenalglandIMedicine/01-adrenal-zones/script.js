document.addEventListener('DOMContentLoaded', () => {
    // State Management
    let currentMode = 'anatomical'; // 'anatomical', 'hormonal', 'functional'
    let selectedZone = null; // 'glomerulosa', 'fasciculata', 'reticularis', 'medulla', or null
    let isSimulating = false;
    let simulationTimers = [];

    // Zone Data Registry based on authoritative lecture source facts
    const zoneData = {
        glomerulosa: {
            name: 'Zona Glomerulosa (Outer Cortex)',
            color: '#4caf50',
            hormone: 'Aldosterone',
            control: 'Angiotensin II, [K+]',
            function: 'Acts on the kidneys to help regulate the excretion of salt to maintain blood pressure. Hyperfunction leads to Hyperaldosteronism.',
            
        },
        fasciculata: {
            name: 'Zona Fasciculata (Central Cortex)',
            color: '#fbc02d',
            hormone: 'Cortisol',
            control: 'ACTH (Adrenocorticotropic Hormone)',
            function: 'Helps the body adapt to physical and emotional stress by boosting blood glucose levels. Hyperfunction leads to Cushing Syndrome.',
            
        },
        reticularis: {
            name: 'Zona Reticularis (Inner Cortex)',
            color: '#f57c00',
            hormone: 'Adrenal Androgens',
            control: 'The lecture notes LH has no effect on adrenal androgen production; it does not specify a positive control in this row.',
            function: 'Promote the development of secondary male sexual characteristics. Hyperfunction leads to virilization in women.',
            
        },
        medulla: {
            name: 'Adrenal Medulla (Inner Core)',
            color: '#e53935',
            hormone: 'Epinephrine & Norepinephrine (Catecholamines)',
            control: 'Autonomic Nervous System',
            function: 'Trigger the "fight or flight" response, increasing heart rate and blood flow to muscles.',
            
        }
    };

    // DOM Elements
    const modeBtns = document.querySelectorAll('.mode-btn');
    const zonePaths = document.querySelectorAll('.zone-path');
    const zoneTriggers = document.querySelectorAll('.zone-label-trigger');
    const simulateBtn = document.getElementById('simulate-btn');
    const resetBtn = document.getElementById('reset-btn');
    
    const infoCard = document.getElementById('zone-info-card');
    const infoTitle = document.getElementById('info-title');
    const infoDesc = document.getElementById('info-desc');
    const dynamicDetails = document.getElementById('dynamic-details');
    const contrastText = document.getElementById('contrast-text');
    const particleLayer = document.getElementById('particle-layer');

    // View Mode Handling
    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modeBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-checked', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-checked', 'true');
            currentMode = btn.getAttribute('data-mode');
            updateViewPresentation();
        });
    });

    function updateViewPresentation() {
        // Adjust visual styles based on mode
        zonePaths.forEach(path => {
            const zone = path.getAttribute('data-zone');
            if (currentMode === 'anatomical') {
                // Standard anatomical coloring
                if (zone === 'glomerulosa') path.style.fill = '#e8f5e9';
                if (zone === 'fasciculata') path.style.fill = '#fff9c4';
                if (zone === 'reticularis') path.style.fill = '#ffe0b2';
                if (zone === 'medulla') path.style.fill = '#ffcdd2';
            } else if (currentMode === 'hormonal') {
                // Hormonal emphasis coloring
                if (zone === 'glomerulosa') path.style.fill = '#c8e6c9';
                if (zone === 'fasciculata') path.style.fill = '#fff59d';
                if (zone === 'reticularis') path.style.fill = '#ffe0b2';
                if (zone === 'medulla') path.style.fill = '#ffab91';
            } else if (currentMode === 'functional') {
                // Functional regulatory tint
                if (zone === 'glomerulosa') path.style.fill = '#a5d6a7';
                if (zone === 'fasciculata') path.style.fill = '#fff176';
                if (zone === 'reticularis') path.style.fill = '#ffcc80';
                if (zone === 'medulla') path.style.fill = '#ef9a9a';
            }
        });

        if (selectedZone) {
            highlightZone(selectedZone);
        } else {
            renderOverviewInfo();
        }
    }

    // Zone Selection Handling (Clicking paths or labels)
    zonePaths.forEach(path => {
        path.addEventListener('click', () => selectZone(path.getAttribute('data-zone')));
        path.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                selectZone(path.getAttribute('data-zone'));
            }
        });
    });

    zoneTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => selectZone(trigger.getAttribute('data-zone')));
        trigger.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                selectZone(trigger.getAttribute('data-zone'));
            }
        });
    });

    function selectZone(zoneKey) {
        selectedZone = zoneKey;
        highlightZone(zoneKey);
        renderZoneDetails(zoneKey);
    }

    function highlightZone(zoneKey) {
        zonePaths.forEach(path => {
            if (path.getAttribute('data-zone') === zoneKey) {
                path.classList.add('active-highlight');
            } else {
                path.classList.remove('active-highlight');
            }
        });
    }

    function renderOverviewInfo() {
        infoCard.style.borderLeftColor = 'var(--primary-color)';
        infoTitle.textContent = 'Adrenal Gland Overview';
        infoDesc.textContent = 'The adrenal gland is divided into two main regions: the Cortex and Medulla. Select any zone above to inspect its lecture-listed hormone output and function.';
        dynamicDetails.innerHTML = `
            <div class="detail-block">
                <h3>Cortex Structure</h3>
                <ul>
                    <li><strong>Outer zone (Glomerulosa):</strong> Aldosterone synthesis</li>
                    <li><strong>Central zone (Fasciculata):</strong> Cortisol synthesis</li>
                    <li><strong>Inner zone (Reticularis):</strong> Androgen biosynthesis</li>
                </ul>
            </div>
            <div class="detail-block">
                <h3>Medulla Structure</h3>
                <ul>
                    <li><strong>Medulla core:</strong> Epinephrine and Norepinephrine</li>
                </ul>
            </div>
        `;
        contrastText.textContent = 'The lecture assigns different hormone outputs to adrenal regions. It does not detail the molecular synthesis steps in this view.';
    }

    function renderZoneDetails(zoneKey) {
        const data = zoneData[zoneKey];
        infoCard.style.borderLeftColor = data.color;
        infoTitle.textContent = data.name;
        
        if (currentMode === 'anatomical') {
            infoDesc.textContent = `Anatomical Region: ${data.name}. Positioned clearly within the adrenal architecture.`;
        } else if (currentMode === 'hormonal') {
            infoDesc.textContent = `Hormone Output: Primary product is ${data.hormone}.`;
        } else {
            infoDesc.textContent = `Functional Regulation: Controlled by ${data.control}.`;
        }

        dynamicDetails.innerHTML = `
            <div class="detail-block">
                <h3>Hormone Product</h3>
                <p><strong>${data.hormone}</strong></p>
            </div>
            <div class="detail-block" style="margin-top:0.75rem;">
                <h3>Control / Regulation</h3>
                <p>${data.control}</p>
            </div>
            <div class="detail-block" style="margin-top:0.75rem;">
                <h3>Physiological Function & Hyperfunction</h3>
                <p>${data.function}</p>
            </div>
        `;

        if (zoneKey === 'glomerulosa') {
            contrastText.textContent = 'Zona glomerulosa is controlled by Angiotensin II and [K+]. Aldosterone regulates sodium excretion and blood pressure.';
        } else if (zoneKey === 'fasciculata') {
            contrastText.textContent = 'Zona fasciculata is controlled by ACTH. Excess cortisol leads to Cushing syndrome (truncal obesity, buffalo hump, hypertension).';
        } else if (zoneKey === 'reticularis') {
            contrastText.textContent = 'The lecture notes that LH has no effect on adrenal androgen production; it does not specify a positive control for this row.';
        } else if (zoneKey === 'medulla') {
            contrastText.textContent = 'Medulla produces epinephrine and norepinephrine under Autonomic Nervous System control (fight-or-flight response).';
        }
    }

    // Guided output tour: highlights source-listed zones and products; it is not a biochemical simulation.
    simulateBtn.addEventListener('click', () => {
        if (isSimulating) return;
        isSimulating = true;
        simulationTimers.forEach(clearTimeout);
        simulationTimers = [];
        simulateBtn.disabled = true;
        simulateBtn.textContent = 'Highlighting Zone Outputs...';
        const order = Object.keys(zoneData);
        let index = 0;
        const showNext = () => {
            if (!isSimulating) return;
            if (index >= order.length) {
                isSimulating = false;
                simulateBtn.disabled = false;
                simulateBtn.textContent = 'Highlight Zone Outputs';
                simulationTimers = [];
                return;
            }
            selectZone(order[index++]);
            const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 700;
            const timer = setTimeout(showNext, delay);
            simulationTimers.push(timer);
        };
        showNext();
    });

    // Reset cancels pending highlights and restores the initial view and selection.
    resetBtn.addEventListener('click', () => {
        isSimulating = false;
        simulationTimers.forEach(clearTimeout);
        simulationTimers = [];
        simulateBtn.disabled = false;
        simulateBtn.textContent = 'Highlight Zone Outputs';
        selectedZone = null;
        zonePaths.forEach(path => path.classList.remove('active-highlight'));
        modeBtns.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-checked', 'false');
        });
        const anatBtn = document.querySelector('[data-mode="anatomical"]');
        anatBtn.classList.add('active');
        anatBtn.setAttribute('aria-checked', 'true');
        currentMode = 'anatomical';
        updateViewPresentation();
    });

    // Initial setup
    updateViewPresentation();
});
