const clinicalFindings = [
  {
    id: "moon-facies",
    title: "Moon Facies & Upper Fat",
    category: "Adipose",
    mapTarget: "moon-facies",
    explanation: "The lecture lists adipose deposition in characteristic sites, including moon facies.",
    verbatim: "Deposition of adipose tissue in characteristic sites such as upper fat, moon facies"
  },
  {
    id: "buffalo-hump",
    title: "Interscapular Buffalo Hump",
    category: "Adipose",
    mapTarget: "buffalo-hump",
    explanation: "The lecture lists an interscapular buffalo hump.",
    verbatim: "Interscapular buffalo hump"
  },
  {
    id: "truncal-obesity",
    title: "Truncal Obesity & Mesenteric Bed",
    category: "Adipose",
    mapTarget: "truncal-obesity",
    explanation: "The lecture lists adipose deposition in the mesenteric bed and truncal obesity.",
    verbatim: "Mesenteric bed, truncal obesity"
  },
  {
    id: "hypertension",
    title: "Hypertension",
    category: "Cardiovascular & Muscle",
    mapTarget: "muscle-weakness",
    explanation: "Hypertension is listed among the clinical findings; the lecture does not give a specific mechanism here.",
    verbatim: "Hypertension, muscle weakness, and fatigability related to mobilization of peripheral supportive tissue"
  },
  {
    id: "muscle-weakness",
    title: "Muscle Weakness & Fatigability",
    category: "Cardiovascular & Muscle",
    mapTarget: "muscle-weakness",
    explanation: "The lecture lists muscle weakness and fatigability related to mobilization of peripheral supportive tissue.",
    verbatim: "Muscle weakness, and fatigability related to mobilization of peripheral supportive tissue"
  },
  {
    id: "osteoporosis",
    title: "Osteoporosis & Bone Catabolism",
    category: "Systemic",
    mapTarget: "renal-calculi",
    explanation: "The lecture states that osteoporosis is caused by increased bone catabolism.",
    verbatim: "Osteoporosis caused by increased bone catabolism"
  },
  {
    id: "skin-striae",
    title: "Cutaneous Striae & Easy Bruisability",
    category: "Skin",
    mapTarget: "truncal-obesity",
    explanation: "The lecture lists cutaneous striae and easy bruisability.",
    verbatim: "Skin manifestation: Cutaneous striae and easy bruisability"
  },
  {
    id: "acne-hirsutism",
    title: "Acne & Hirsutism",
    category: "Skin",
    mapTarget: null,
    explanation: "The lecture lists acne and hirsutism among the skin manifestations.",
    verbatim: "Acne, hirsutism"
  },
  {
    id: "menstrual-changes",
    title: "Menstrual Changes (Oligomenorrhea / Amenorrhea)",
    category: "Metabolic & Endocrine",
    mapTarget: null,
    explanation: "The lecture lists oligomenorrhea and amenorrhea in women due to increased adrenal androgen secretion.",
    verbatim: "Menstrual changes: oligomenorrhea, and amenorrhea (women) due to increased adrenal androgen secretion"
  },
  {
    id: "glucose-intolerance",
    title: "Glucose Intolerance & Diabetes",
    category: "Metabolic & Endocrine",
    mapTarget: null,
    explanation: "The lecture lists glucose intolerance as common and states that 20% of patients have diabetes.",
    verbatim: "Glucose intolerance (common, with 20% of patients having diabetes per slide)"
  },
  {
    id: "hypokalemia",
    title: "Hypokalemia & Leukocytosis",
    category: "Metabolic & Endocrine",
    mapTarget: null,
    explanation: "The lecture attributes hypokalemia to the mineralocorticoid effect of steroids and says it is usually not clinically significant; it also lists leukocytosis.",
    verbatim: "Hypokalemia (due to the mineralocorticoid effect of the steroids; usually not clinically significant) and leukocytosis"
  },
  {
    id: "renal-calculi",
    title: "Renal Calculi (Kidney Stones)",
    category: "Systemic",
    mapTarget: null,
    explanation: "The lecture lists renal calculi from increased calcium.",
    verbatim: "Renal calculi from increased calcium"
  },
  {
    id: "glaucoma",
    title: "Glaucoma (Increased Intraocular Pressure)",
    category: "Systemic",
    mapTarget: null,
    explanation: "The lecture explains glaucoma as increased pressure inside the eye.",
    verbatim: "Glaucoma is increases pressure inside the eye."
  },
  {
    id: "infections",
    title: "Increased Infection Susceptibility",
    category: "Systemic",
    mapTarget: null,
    explanation: "The lecture attributes increased susceptibility to infections to diminished neutrophil function due to high glucocorticoids.",
    verbatim: "Increased susceptibility to infections because neutrophils exhibit diminished function as a result of high glucocorticoids"
  }
];

let currentActiveId = null;
let currentFilter = "all";

function init() {
  document.getElementById("resetScene").addEventListener("click", resetScene);
  renderCategoriesList();
  setupFilters();
  setupBodyMapHotspots();
}

function resetScene() {
  currentActiveId = null;
  currentFilter = "all";
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === "all");
  });
  document.getElementById("categoryBadge").textContent = "Select a finding";
  document.getElementById("evidenceContent").innerHTML = `<div class="empty-state"><h3>No finding selected</h3><p>Choose a listed clinical finding to review what the lecture states.</p></div>`;
  renderCategoriesList();
}

function renderCategoriesList() {
  const container = document.getElementById("categoriesList");
  container.innerHTML = "";

  const filtered = currentFilter === "all" 
    ? clinicalFindings 
    : clinicalFindings.filter(f => f.category === currentFilter);

  filtered.forEach(item => {
    const div = document.createElement("div");
    div.className = `finding-item ${currentActiveId === item.id ? "active" : ""}`;
    div.setAttribute("role", "button");
    div.setAttribute("tabindex", "0");
    div.innerHTML = `
      <span>${item.title}</span>
      <span class="category-tag">${item.category}</span>
    `;
    
    div.addEventListener("click", () => selectFinding(item.id));
    div.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectFinding(item.id);
      }
    });

    container.appendChild(div);
  });
}

function setupFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-filter");
      renderCategoriesList();
    });
  });
}

function setupBodyMapHotspots() {
  const bodyParts = document.querySelectorAll(".body-part");
  bodyParts.forEach(part => {
    const targetId = part.getAttribute("data-target");
    
    part.addEventListener("click", () => {
      // Find the first finding that matches this body map target
      const match = clinicalFindings.find(f => f.mapTarget === targetId);
      if (match) {
        selectFinding(match.id);
      }
    });

    part.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const match = clinicalFindings.find(f => f.mapTarget === targetId);
        if (match) {
          selectFinding(match.id);
        }
      }
    });
  });
}

function selectFinding(id) {
  currentActiveId = id;
  renderCategoriesList();
  renderEvidencePanel(id);
}

function renderEvidencePanel(id) {
  const finding = clinicalFindings.find(f => f.id === id);
  const panel = document.getElementById("evidencePanel");
  const badge = document.getElementById("categoryBadge");
  const content = document.getElementById("evidenceContent");

  if (!finding) return;

  badge.textContent = finding.category;

  content.innerHTML = `
    <div class="finding-detail-view">
      <h3>${finding.title}</h3>
      
      <div class="detail-section">
        <h4>Lecture-Sourced Explanation</h4>
        <p>${finding.explanation}</p>
      </div>

      <div class="lecture-verbatim">
        <h4>Official Lecture Slide Source</h4>
        <p>“${finding.verbatim}”</p>
      </div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", init);
