document.addEventListener('DOMContentLoaded', () => {
  const presentations = {
    intrauterine: {
      label: 'Intrauterine Stage',
      male: {
        title: 'Macrogenitosoma precox',
        description: 'The lecture lists “Macrogenitosoma precox” for males in the intrauterine category.'
      },
      female: {
        title: 'Female pseudohermaphroditism',
        description: 'The lecture lists “Pseudohermaphroditism” for females in the intrauterine category.'
      }
    },
    beforePuberty: {
      label: 'Before Puberty Stage',
      male: {
        title: 'Precocious pseudopuberty',
        description: 'The lecture lists precocious pseudopuberty and states spermatogenic function is absent.'
      },
      female: {
        title: 'Primary amenorrhea',
        description: 'The lecture lists primary amenorrhea for females before puberty.'
      }
    },
    afterPuberty: {
      label: 'After Puberty Stage',
      male: {
        title: 'Late manifestations',
        description: 'The lecture lists late manifestations for males after puberty and describes this presentation as rare.'
      },
      female: {
        title: 'Breast atrophy, secondary amenorrhea, hirsutism',
        description: 'The lecture lists breast atrophy, secondary amenorrhea, and hirsutism for females after puberty.'
      }
    }
  };

  let currentAge = 'intrauterine';
  let currentSex = 'male';

  const ageBtns = document.querySelectorAll('.age-btn');
  const sexBtns = document.querySelectorAll('.sex-btn');
  const resetBtn = document.getElementById('reset-btn');
  
  const selectedAgeTag = document.getElementById('selected-age-tag');
  const selectedSexTag = document.getElementById('selected-sex-tag');
  const manifestationTitle = document.getElementById('manifestation-title');
  const manifestationDesc = document.getElementById('manifestation-desc');
  
  const tableRows = {
    intrauterine: document.getElementById('row-intrauterine'),
    beforePuberty: document.getElementById('row-beforePuberty'),
    afterPuberty: document.getElementById('row-afterPuberty')
  };

  function updateView() {
    // Update button states
    ageBtns.forEach(btn => {
      if (btn.getAttribute('data-age') === currentAge) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });

    sexBtns.forEach(btn => {
      if (btn.getAttribute('data-sex') === currentSex) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });

    // Update display panel content
    const presentationData = presentations[currentAge];
    selectedAgeTag.textContent = presentationData.label;
    selectedSexTag.textContent = currentSex === 'male' ? 'Male Presentation' : 'Female Presentation';

    const specificData = presentationData[currentSex];
    manifestationTitle.textContent = specificData.title;
    manifestationDesc.textContent = specificData.description;

    // Highlight table row
    Object.keys(tableRows).forEach(key => {
      if (key === currentAge) {
        tableRows[key].classList.add('active-row');
      } else {
        tableRows[key].classList.remove('active-row');
      }
    });
  }

  ageBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentAge = btn.getAttribute('data-age');
      updateView();
    });
  });

  sexBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentSex = btn.getAttribute('data-sex');
      updateView();
    });
  });

  resetBtn.addEventListener('click', () => {
    currentAge = 'intrauterine';
    currentSex = 'male';
    updateView();
  });

  // Initial render
  updateView();
});