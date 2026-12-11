document.addEventListener('DOMContentLoaded', () => {
  // State management
  const state = {
    step: 1,
    renin: null, // 'primary' or 'secondary'
    imaging: null, // 'unilateral' or 'bilateral'
    avs: null // 'other' or 'bilateral_high'
  };

  // DOM Elements
  const stepContents = document.querySelectorAll('.step-content');
  const navBtns = document.querySelectorAll('.step-btn');

  // Step 1 Elements
  const reninCards = document.querySelectorAll('[data-renin]');
  const step1Feedback = document.getElementById('step1-feedback');
  const toStep2Btn = document.getElementById('to-step-2');

  // Step 2 Elements
  const imagingCards = document.querySelectorAll('[data-imaging]');
  const step2Feedback = document.getElementById('step2-feedback');
  const toStep3Btn = document.getElementById('to-step-3');
  const backTo1Btn = document.getElementById('back-to-1');

  // Step 3 Elements
  const avsCards = document.querySelectorAll('[data-avs]');
  const step3Feedback = document.getElementById('step3-feedback');
  const toStep4Btn = document.getElementById('to-step-4');
  const backTo2Btn = document.getElementById('back-to-2');

  // Step 4 Elements
  const backTo3Btn = document.getElementById('back-to-3');
  const resetBtn = document.getElementById('reset-btn');
  const finalSummary = document.getElementById('final-summary');

  // Navigation Function
  function setStep(newStep) {
    state.step = newStep;
    
    stepContents.forEach(content => content.classList.remove('active'));
    document.getElementById(`step-${newStep}-content`).classList.add('active');

    navBtns.forEach(btn => {
      const btnStep = parseInt(btn.getAttribute('data-step'));
      if (btnStep === newStep) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
      
      // Enable navigation progressively or if visited
      if (btnStep <= newStep || (btnStep === 2 && state.renin) || (btnStep === 3 && state.imaging) || (btnStep === 4 && state.avs)) {
        btn.disabled = false;
      } else {
        // Keep future steps locked unless unlocked
        if (btnStep > newStep) {
           // check prerequisites
           if (btnStep === 2 && !state.renin) btn.disabled = true;
           if (btnStep === 3 && !state.imaging) btn.disabled = true;
           if (btnStep === 4 && !state.avs) btn.disabled = true;
        }
      }
    });

    if (newStep === 4) {
      renderFinalSummary();
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetStep = parseInt(btn.getAttribute('data-step'));
      if (!btn.disabled) {
        setStep(targetStep);
      }
    });
  });

  // Step 1 Interaction: Renin
  reninCards.forEach(card => {
    card.addEventListener('click', () => {
      reninCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.renin = card.getAttribute('data-renin');

      if (state.renin === 'primary') {
        step1Feedback.innerHTML = `<strong>Primary aldosteronism:</strong> The stimulus is within the adrenal gland. The lecture says plasma renin estimation is essential for distinguishing primary from secondary disease, but this excerpt does not state a primary value or cutoff.`;
        toStep2Btn.disabled = false;
      } else {
        step1Feedback.innerHTML = `<strong>Secondary aldosteronism:</strong> The lecture states low effective circulating volume can cause elevated renin; examples include renal artery stenosis, cirrhosis, and CHF.`;
        toStep2Btn.disabled = false;
      }
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  toStep2Btn.addEventListener('click', () => {
    if (state.renin === 'secondary') {
      // Jump directly to step 4 summary for secondary hyperaldosteronism
      state.imaging = null;
      state.avs = null;
      setStep(4);
    } else {
      setStep(2);
    }
  });

  backTo1Btn.addEventListener('click', () => setStep(1));

  // Step 2 Interaction: Imaging
  imagingCards.forEach(card => {
    card.addEventListener('click', () => {
      imagingCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.imaging = card.getAttribute('data-imaging');

      if (state.imaging === 'unilateral') {
        step2Feedback.innerHTML = `<strong>Source-listed cause: unilateral adrenal adenoma (~70%).</strong> A mass on CT/MRI may be incidental. The lecture says bilateral adrenal venous sampling is done before surgery even when imaging shows a mass.`;
      } else {
        step2Feedback.innerHTML = `<strong>Source-listed cause: bilateral adrenal hyperplasia (~30%).</strong> The lecture does not define a specific CT/MRI appearance for this finding.`;
      }
      toStep3Btn.disabled = false;
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  toStep3Btn.addEventListener('click', () => setStep(3));
  backTo2Btn.addEventListener('click', () => setStep(2));

  // Step 3 Interaction: AVS
  avsCards.forEach(card => {
    card.addEventListener('click', () => {
      avsCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.avs = card.getAttribute('data-avs');

      if (state.avs === 'other') {
        step3Feedback.innerHTML = `<strong>Other sampling pattern:</strong> This lecture excerpt does not specify its interpretation. Do not infer a diagnosis or surgery decision from this scene.`;
      } else {
        step3Feedback.innerHTML = `<strong>Lecture result:</strong> Both adrenal veins show high aldosterone secretion. The lecture identifies bilateral adrenal hyperplasia and says not to remove the adrenal mass because it is an incidental finding.`;
      }
      toStep4Btn.disabled = false;
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  toStep4Btn.addEventListener('click', () => setStep(4));
  backTo3Btn.addEventListener('click', () => setStep(3));

  // Reset Button
  resetBtn.addEventListener('click', () => {
    state.step = 1;
    state.renin = null;
    state.imaging = null;
    state.avs = null;

    reninCards.forEach(c => c.classList.remove('selected'));
    imagingCards.forEach(c => c.classList.remove('selected'));
    avsCards.forEach(c => c.classList.remove('selected'));

    step1Feedback.innerHTML = `<p>Select a renin status above to see its diagnostic significance.</p>`;
    step2Feedback.innerHTML = `<p>Select an imaging finding to proceed.</p>`;
    step3Feedback.innerHTML = `<p>Select a sampling result. The lecture provides an interpretation for both adrenal veins showing high secretion.</p>`;

    toStep2Btn.disabled = true;
    toStep3Btn.disabled = true;
    toStep4Btn.disabled = true;

    setStep(1);
  });

  // Render Final Summary
  function renderFinalSummary() {
    let html = '';

    if (state.renin === 'secondary') {
      html = `
        <h3>Secondary Hyperaldosteronism Pathway</h3>
        <ul>
          <li><strong>Renin:</strong> The lecture states elevated renin is associated with the low-effective-volume stimulus.</li>
          <li><strong>Mechanism:</strong> Driven by extra-adrenal stimulus (e.g., Renal artery stenosis, cirrhosis, or congestive heart failure causing low effective circulating volume).</li>
          <li><strong>Management Protocol:</strong> Treated by <em>correcting the underlying cause</em>. The lecture states secondary hyperaldosteronism is treated by correcting its cause.</li>
        </ul>
        <p class="badge" style="background: var(--primary); color: #fff;">Path Complete</p>
      `;
    } else {
      // Primary
      const imagingText = state.imaging === 'unilateral' ? 'Unilateral adrenal adenoma (listed primary cause)' : 'Bilateral adrenal hyperplasia (listed primary cause)';
      const avsText = state.avs === 'bilateral_high' ? 'Both Adrenal Veins High Secretion' : 'Other result (interpretation not specified in lecture excerpt)';
      
      let managementText = '';
      if (state.avs !== 'bilateral_high') {
        managementText = `<strong>Interpretation not specified:</strong> The lecture excerpt does not provide a diagnosis or treatment decision for this sampling pattern. The lecture lists surgery for tumors and spironolactone or eplerenone as medical treatment, without connecting those choices to this result.`;
      } else {
        managementText = `<strong>Lecture exception:</strong> Both adrenal veins show high secretion, so the lecture identifies bilateral adrenal hyperplasia and says not to remove the incidental adrenal mass. It lists spironolactone or eplerenone as medical treatment.`;
      }

      html = `
        <h3>Primary Hyperaldosteronism Pathway</h3>
        <ul>
          <li><strong>Renin:</strong> The lecture says to estimate plasma renin but this excerpt gives no primary value or cutoff.</li>
          <li><strong>Imaging Finding:</strong> ${imagingText}</li>
          <li><strong>Venous Sampling (AVS):</strong> ${avsText}</li>
        </ul>
        <div class="feedback-box" style="margin-top: 1rem;">
          <p>${managementText}</p>
        </div>
      `;
    }

    finalSummary.innerHTML = html;
  }
});
