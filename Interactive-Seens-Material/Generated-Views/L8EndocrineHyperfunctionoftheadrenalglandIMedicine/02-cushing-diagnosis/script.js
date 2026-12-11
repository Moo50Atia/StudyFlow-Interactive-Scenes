// State model for Cushing Syndrome diagnostic workflow
let testStates = [false, false, false]; // false = negative, true = positive
let confirmed = false;
let selectedACTH = null;

function toggleTest(index) {
  testStates[index - 1] = !testStates[index - 1];
  updateUI();
}

function updateUI() {
  let positiveCount = 0;

  for (let i = 0; i < 3; i++) {
    const screen = document.getElementById(`screen-${i + 1}`);
    if (testStates[i]) {
      screen.textContent = 'Result: POSITIVE (Elevated)';
      screen.className = 'term-screen positive';
      positiveCount++;
    } else {
      screen.textContent = 'Result: Negative / Normal';
      screen.className = 'term-screen negative';
    }
  }

  document.getElementById('positive-count').textContent = `${positiveCount} / 3`;

  const statusEl = document.getElementById('confirmation-status');
  const proceedBtn = document.getElementById('proceed-btn');

  if (positiveCount >= 2) {
    confirmed = true;
    statusEl.textContent = 'Confirmed (&ge; 2 Positive)';
    statusEl.className = 'status-unlocked';
    proceedBtn.removeAttribute('disabled');
  } else {
    confirmed = false;
    statusEl.textContent = 'Locked (Needs &ge; 2 Positive Tests)';
    statusEl.className = 'status-locked';
    proceedBtn.setAttribute('disabled', 'true');
  }
}

function proceedToLocalization() {
  if (!confirmed) return;
  
  const confSection = document.getElementById('confirmation-section');
  const locSection = document.getElementById('localization-section');

  confSection.style.opacity = '0.6';
  confSection.style.pointerEvents = 'none';

  locSection.classList.remove('disabled-phase', 'hidden');
  locSection.scrollIntoView({ behavior: 'smooth' });
}

returnToConfirmation = function() {
  const confSection = document.getElementById('confirmation-section');
  const locSection = document.getElementById('localization-section');

  confSection.style.opacity = '1';
  confSection.style.pointerEvents = 'auto';

  locSection.classList.add('disabled-phase', 'hidden');
  confSection.scrollIntoView({ behavior: 'smooth' });
};

function selectACTH(type) {
  selectedACTH = type;
  const highBtn = document.getElementById('btn-high-acth');
  const lowBtn = document.getElementById('btn-low-acth');
  const branchContainer = document.getElementById('branch-results');
  const highBranch = document.getElementById('high-branch');
  const lowBranch = document.getElementById('low-branch');

  branchContainer.classList.remove('hidden');

  if (type === 'high') {
    highBtn.classList.add('selected');
    lowBtn.classList.remove('selected');
    highBranch.classList.remove('hidden');
    lowBranch.classList.add('hidden');
  } else {
    lowBtn.classList.add('selected');
    highBtn.classList.remove('selected');
    lowBranch.classList.remove('hidden');
    highBranch.classList.add('hidden');
  }
}

function resetScene() {
  testStates = [false, false, false];
  confirmed = false;
  selectedACTH = null;

  const confSection = document.getElementById('confirmation-section');
  const locSection = document.getElementById('localization-section');

  confSection.style.opacity = '1';
  confSection.style.pointerEvents = 'auto';
  locSection.classList.add('disabled-phase', 'hidden');

  document.getElementById('btn-high-acth').classList.remove('selected');
  document.getElementById('btn-low-acth').classList.remove('selected');
  document.getElementById('branch-results').classList.add('hidden');
  document.getElementById('high-branch').classList.add('hidden');
  document.getElementById('low-branch').classList.add('hidden');

  updateUI();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

// Initialize UI on load
updateUI();
