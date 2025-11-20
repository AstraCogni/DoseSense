// ----- Conversion reference data -----

const conversionGroups = {
  "Commonly Used": [
    "1 g = 1000 mg",
    "1 mg = 1000 µg",
    "1 L = 1000 mL",
    "1 hr = 60 min",
    "1 min = 60 sec",
  ],
  Time: ["1 hr = 60 min", "1 min = 60 sec"],
  "Metric (mass/vol)": ["1 g = 1000 mg", "1 mg = 1000 µg", "1 L = 1000 mL"],
  "Metric ↔ English": ["1 lb = 0.4536 kg", "1 mi = 5280 ft"],
  "Household ↔ mL": ["1 tsp = 5 mL", "1 tbsp = 15 mL"],
};

// ----- Lessons + questions -----

const lessons = [
  {
    id: "0.0",
    code: "0.0",
    shortLabel: "0.0 Core",
    title: "0.0: Core Conversions",
    factorGroup: "Commonly Used",
    questions: [
      {
        prompt: "Convert 5 g to mg.",
        meta: "mg ↔ g",
        answerValue: 5000,
        displayUnit: "mg",
        tolerance: 0.01,
        latexSteps: [
          "\\text{Start with } 5\\,\\mathrm{g}.",
          "5\\,\\mathrm{g} \\times \\dfrac{1000\\,\\mathrm{mg}}{1\\,\\mathrm{g}}",
          "5 \\times 1000 = 5000\\,\\mathrm{mg}",
        ],
        intuition:
          "Milligrams are smaller than grams, so the number should get bigger. 5000 mg makes sense.",
      },
      {
        prompt: "Convert 0.25 hr to minutes.",
        meta: "hr ↔ min",
        answerValue: 15,
        displayUnit: "min",
        tolerance: 0.01,
        latexSteps: [
          "\\text{Start with } 0.25\\,\\mathrm{hr}.",
          "0.25\\,\\mathrm{hr} \\times \\dfrac{60\\,\\mathrm{min}}{1\\,\\mathrm{hr}}",
          "0.25 \\times 60 = 15\\,\\mathrm{min}",
        ],
        intuition:
          "A quarter of an hour is 15 minutes — if you got something far from 15, re-check the factor.",
      },
      {
        prompt: "Convert 750 mL to liters.",
        meta: "mL ↔ L",
        answerValue: 0.75,
        displayUnit: "L",
        tolerance: 0.001,
        latexSteps: [
          "\\text{Start with } 750\\,\\mathrm{mL}.",
          "750\\,\\mathrm{mL} \\times \\dfrac{1\\,\\mathrm{L}}{1000\\,\\mathrm{mL}}",
          "750 \\div 1000 = 0.75\\,\\mathrm{L}",
        ],
        intuition:
          "1000 mL is 1 L; 750 mL should be a bit less than 1 L. 0.75 L fits.",
      },
      {
        prompt: "Convert 154 lb to kilograms.",
        meta: "lb ↔ kg",
        answerValue: 69.9,
        displayUnit: "kg",
        tolerance: 0.2,
        latexSteps: [
          "\\text{Use } 1\\,\\mathrm{lb} = 0.4536\\,\\mathrm{kg}.",
          "154\\,\\mathrm{lb} \\times \\dfrac{0.4536\\,\\mathrm{kg}}{1\\,\\mathrm{lb}}",
          "154 \\times 0.4536 \\approx 69.9\\,\\mathrm{kg}",
        ],
        intuition:
          "A rough mental check is lb ÷ 2; 154 ÷ 2 ≈ 77 kg, so 69.9 kg is in the right ballpark.",
      },
    ],
  },
  {
    id: "0.5",
    code: "0.5",
    shortLabel: "0.5 DA Warm-Up",
    title: "0.5: Dimensional Analysis Warm-Up",
    factorGroup: "Time",
    questions: [
      {
        prompt: "Convert 1.5 hr to seconds using a DA chain.",
        meta: "hr → min → sec",
        answerValue: 5400,
        displayUnit: "sec",
        tolerance: 0.5,
        latexSteps: [
          "1.5\\,\\mathrm{hr} \\times \\dfrac{60\\,\\mathrm{min}}{1\\,\\mathrm{hr}} = 90\\,\\mathrm{min}",
          "90\\,\\mathrm{min} \\times \\dfrac{60\\,\\mathrm{sec}}{1\\,\\mathrm{min}} = 5400\\,\\mathrm{sec}",
        ],
        intuition:
          "1 hour is 3600 seconds, so 1.5 hours should be 5400 seconds.",
      },
      {
        prompt:
          "A vehicle is traveling at 60 mph. Convert this speed to feet per minute.",
        meta: "mph → mi/hr → ft/hr → ft/min",
        answerValue: 5280,
        displayUnit: "ft/min",
        tolerance: 1,
        latexSteps: [
          "60\\,\\dfrac{\\mathrm{mi}}{\\mathrm{hr}} \\times \\dfrac{5280\\,\\mathrm{ft}}{1\\,\\mathrm{mi}} = 316{,}800\\,\\dfrac{\\mathrm{ft}}{\\mathrm{hr}}",
          "316{,}800\\,\\dfrac{\\mathrm{ft}}{\\mathrm{hr}} \\times \\dfrac{1\\,\\mathrm{hr}}{60\\,\\mathrm{min}} = 5280\\,\\dfrac{\\mathrm{ft}}{\\mathrm{min}}",
        ],
        intuition:
          "60 mph is one mile every minute; that’s 5280 feet each minute.",
      },
      {
        prompt:
          "An IV pump is set to 120 mL/hr. How many mL per minute is this?",
        meta: "mL/hr → mL/min",
        answerValue: 2,
        displayUnit: "mL/min",
        tolerance: 0.05,
        latexSteps: [
          "120\\,\\dfrac{\\mathrm{mL}}{\\mathrm{hr}} \\times \\dfrac{1\\,\\mathrm{hr}}{60\\,\\mathrm{min}}",
          "= 2\\,\\dfrac{\\mathrm{mL}}{\\mathrm{min}}",
        ],
        intuition:
          "120 mL over 60 minutes is 2 mL each minute.",
      },
      {
        prompt: "A medication runs at 6 mg/hr. Convert this rate to µg/min.",
        meta: "mg/hr → µg/hr → µg/min",
        answerValue: 100,
        displayUnit: "µg/min",
        tolerance: 0.5,
        latexSteps: [
          "6\\,\\dfrac{\\mathrm{mg}}{\\mathrm{hr}} \\times \\dfrac{1000\\,\\mathrm{\\mu g}}{1\\,\\mathrm{mg}} = 6000\\,\\dfrac{\\mathrm{\\mu g}}{\\mathrm{hr}}",
          "6000\\,\\dfrac{\\mathrm{\\mu g}}{\\mathrm{hr}} \\times \\dfrac{1\\,\\mathrm{hr}}{60\\,\\mathrm{min}} = 100\\,\\dfrac{\\mathrm{\\mu g}}{\\mathrm{min}}",
        ],
        intuition:
          "Going from mg to µg makes the number much larger, then dividing by 60 brings it back down. Ending at 100 µg/min is reasonable.",
      },
    ],
  },
  {
    id: "1.0",
    code: "1.0",
    shortLabel: "1.0 Vials → mL",
    title: "1.0: Vials → Volume",
    factorGroup: "Metric (mass/vol)",
    questions: [
      {
        prompt:
          "You have a vial labeled 100 mg in 2 mL. How many mL do you draw up for a 25 mg dose?",
        meta: "Vial dose → ordered dose (mg → mL)",
        displayUnit: "", // set by Step 1 selection
        tolerance: 0.02,
        vialParams: { have_mg: 100, per_ml: 2, want_mg: 25 },
        targets: [
          { id: "volume", label: "Volume in syringe/bag (mL)" },
          { id: "drug_amount", label: "Drug amount (mg, g, µg)" },
          { id: "drip_rate", label: "Drip rate (gtt/min)" },
          { id: "pump_rate", label: "Pump rate (mL/hr)" },
          { id: "weight_rate", label: "Weight-based dose/rate (mg/kg, µg/kg/min)" },
        ],
        correctTargetId: "volume",
        unitByTargetId: {
          volume: "mL",
          drug_amount: "mg",
          drip_rate: "gtt/min",
          pump_rate: "mL/hr",
          weight_rate: "mg/kg",
        },
      },
      {
        prompt:
          "A vial contains 10 mg in 5 mL. How many mL do you draw up to give 4 mg?",
        meta: "Vial dose → ordered dose (mg → mL)",
        displayUnit: "",
        tolerance: 0.05,
        vialParams: { have_mg: 10, per_ml: 5, want_mg: 4 },
        targets: [
          { id: "volume", label: "Volume in syringe/bag (mL)" },
          { id: "drug_amount", label: "Drug amount (mg, g, µg)" },
          { id: "drip_rate", label: "Drip rate (gtt/min)" },
          { id: "pump_rate", label: "Pump rate (mL/hr)" },
          { id: "weight_rate", label: "Weight-based dose/rate (mg/kg, µg/kg/min)" },
        ],
        correctTargetId: "volume",
        unitByTargetId: {
          volume: "mL",
          drug_amount: "mg",
          drip_rate: "gtt/min",
          pump_rate: "mL/hr",
          weight_rate: "mg/kg",
        },
      },
    ],
  },
];

// ----- State -----

let currentLessonIndex = 0;
let currentQuestionIndex = 0;
let activeConversionCategory = "Commonly Used";
let currentTargetId = null;

// ----- DOM elements -----

const lessonNavEl = document.getElementById("lessonNav");
const problemTextEl = document.getElementById("problemText");
const questionMetaEl = document.getElementById("questionMeta");
const answerInputEl = document.getElementById("answerInput");
const submitBtn = document.getElementById("submitBtn");
const nextBtn = document.getElementById("nextBtn");
const feedbackChipEl = document.getElementById("feedbackChip");
const solutionBoxEl = document.getElementById("solutionBox");
const conversionFilterEl = document.getElementById("conversionFilter");
const conversionListEl = document.getElementById("conversionList");
const videoLinkEl = document.getElementById("videoLink");
const targetStepEl = document.getElementById("targetStep");
const targetOptionsEl = document.getElementById("targetOptions");
const unitDisplayEl = document.getElementById("unitDisplay");

// ----- Nav + conversion UI -----

function initLessonNav() {
  lessons.forEach((lesson, idx) => {
    const btn = document.createElement("button");
    btn.className = "lesson-btn" + (idx === 0 ? " active" : "");
    btn.textContent = lesson.shortLabel || lesson.title;
    btn.addEventListener("click", () => switchLesson(idx));
    lessonNavEl.appendChild(btn);
  });
}

function switchLesson(idx) {
  currentLessonIndex = idx;
  currentQuestionIndex = 0;
  document.querySelectorAll(".lesson-btn").forEach((b, i) =>
    b.classList.toggle("active", i === idx)
  );
  renderLesson();
}

function initConversionFilter() {
  Object.keys(conversionGroups).forEach((name) => {
    const chip = document.createElement("button");
    chip.className =
      "filter-chip" + (name === activeConversionCategory ? " active" : "");
    chip.textContent = name;
    chip.addEventListener("click", () => {
      activeConversionCategory = name;
      updateConversionFilter();
    });
    conversionFilterEl.appendChild(chip);
  });
  updateConversionFilter();
}

function updateConversionFilter() {
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.classList.toggle(
      "active",
      chip.textContent === activeConversionCategory
    );
  });
  conversionListEl.innerHTML = "";
  (conversionGroups[activeConversionCategory] || []).forEach((line) => {
    const li = document.createElement("li");
    const code = document.createElement("code");
    code.textContent = line;
    li.appendChild(code);
    conversionListEl.appendChild(li);
  });
}

// ----- Target chips -----

function renderTargets(q) {
  targetOptionsEl.innerHTML = "";
  currentTargetId = null;

  if (!q.targets || !q.targets.length) {
    targetStepEl.style.display = "none";
    return;
  }

  targetStepEl.style.display = "block";
  q.targets.forEach((t) => {
    const btn = document.createElement("button");
    btn.className = "target-chip";
    btn.textContent = t.label;
    btn.dataset.id = t.id;
    btn.addEventListener("click", () => {
      currentTargetId = t.id;
      targetOptionsEl.querySelectorAll(".target-chip").forEach((x) => {
        x.classList.toggle("active", x === btn);
      });

      // STEP 1 controls the unit pill when mapping is provided
      if (q.unitByTargetId && q.unitByTargetId[t.id]) {
        unitDisplayEl.textContent = q.unitByTargetId[t.id];
      }
    });
    targetOptionsEl.appendChild(btn);
  });
}

// ----- Rendering -----

function renderLesson() {
  const lesson = lessons[currentLessonIndex];
  activeConversionCategory = lesson.factorGroup || "Commonly Used";
  updateConversionFilter();
  renderQuestion();
  resetFeedbackAndSolution();
}

function renderQuestion() {
  const lesson = lessons[currentLessonIndex];
  const questions = lesson.questions || [];
  if (!questions.length) {
    problemTextEl.textContent = "No questions for this lesson yet.";
    questionMetaEl.textContent = "";
    submitBtn.disabled = true;
    nextBtn.disabled = true;
    unitDisplayEl.textContent = "";
    targetStepEl.style.display = "none";
    return;
  }
  submitBtn.disabled = false;
  nextBtn.disabled = false;

  const q = questions[currentQuestionIndex];
  problemTextEl.innerHTML = q.prompt;
  questionMetaEl.textContent = q.meta || "";
  answerInputEl.value = "";

  // For DA warm-ups, show fixed unit; for dosing lessons, wait for Step 1
  if (q.targets && q.targets.length) {
    unitDisplayEl.textContent = "";
  } else {
    unitDisplayEl.textContent = q.displayUnit || "";
  }

  renderTargets(q);
}

function resetFeedbackAndSolution() {
  feedbackChipEl.innerHTML = "";
  solutionBoxEl.innerHTML = `
    <div class="solution-empty">
      Work the problem, then we’ll show the chain and intuition check.
    </div>
  `;
}

function setFeedback(msg, ok) {
  const cls = ok ? "correct" : "incorrect";
  feedbackChipEl.innerHTML = `<div class="feedback-chip ${cls}">${msg}</div>`;
}

// ----- Backend call for vial DA (Lesson 1.0) -----

async function fetchVialExplanation(vialParams) {
  try {
    const res = await fetch("/api/dose/vial-to-volume", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(vialParams),
    });
    const data = await res.json();
    if (data.error) return null;
    return data;
  } catch (e) {
    console.error("Vial API error:", e);
    return null;
  }
}

// ----- Answer check -----

async function checkAnswer() {
  const lesson = lessons[currentLessonIndex];
  const questions = lesson.questions || [];
  if (!questions.length) return;
  const q = questions[currentQuestionIndex];

  const val = parseFloat(answerInputEl.value);
  if (!Number.isFinite(val)) {
    setFeedback("Enter a number for your answer.", false);
    return;
  }

  // Enforce Step 1 where targets exist
  let targetCorrect = true;
  if (q.targets && q.targets.length) {
    if (!currentTargetId) {
      setFeedback("First choose what you are solving for in Step 1.", false);
      return;
    }
    targetCorrect = currentTargetId === q.correctTargetId;
  }

  let expectedValue = q.answerValue;
  let backendDA = null;

  // Use backend as source of truth for vial questions
  if (lesson.id === "1.0" && q.vialParams) {
    backendDA = await fetchVialExplanation(q.vialParams);
    if (backendDA && typeof backendDA.ml_to_draw === "number") {
      expectedValue = backendDA.ml_to_draw;
    }
  }

  if (!Number.isFinite(expectedValue)) {
    setFeedback("No expected answer configured for this question.", false);
    return;
  }

  const tolerance = q.tolerance ?? 0.01;
  const valueCorrect = Math.abs(val - expectedValue) <= tolerance;

  if (valueCorrect && targetCorrect) {
    setFeedback("Correct — the chain and target both check out.", true);
  } else if (valueCorrect && !targetCorrect) {
    setFeedback(
      "Your math is right, but you’re solving for the wrong thing. Re-check Step 1.",
      false
    );
  } else if (!valueCorrect && targetCorrect) {
    setFeedback("You picked the right target, but the math is off.", false);
  } else {
    setFeedback(
      "Target and value are both off. Reset and rebuild your chain from the units.",
      false
    );
  }

  // ----- Solution rendering -----

  if (backendDA && backendDA.latex_steps) {
    const stepsHtml = backendDA.latex_steps
      .map((s) => `<div class="solution-step">\\[${s}\\]</div>`)
      .join("");
    const reasonHtml = backendDA.reason_check
      ? `<div class="solution-intuition">${backendDA.reason_check}</div>`
      : "";
    solutionBoxEl.innerHTML = `
      <div class="solution-title">Step-by-step DA chain (vial setup)</div>
      ${stepsHtml}
      ${reasonHtml}
    `;
    if (window.MathJax?.typesetPromise) {
      MathJax.typesetPromise([solutionBoxEl]);
    }
  } else if (q.latexSteps) {
    const stepsHtml = q.latexSteps
      .map((s) => `<div class="solution-step">\\[${s}\\]</div>`)
      .join("");
    const intuitionHtml = q.intuition
      ? `<div class="solution-intuition">${q.intuition}</div>`
      : "";
    solutionBoxEl.innerHTML = `
      <div class="solution-title">Step-by-step DA chain</div>
      ${stepsHtml}
      ${intuitionHtml}
    `;
    if (window.MathJax?.typesetPromise) {
      MathJax.typesetPromise([solutionBoxEl]);
    }
  } else if (q.intuition) {
    solutionBoxEl.innerHTML = `
      <div class="solution-title">Reasoning</div>
      <div class="solution-intuition">${q.intuition}</div>
    `;
  }
}

function nextQuestion() {
  const lesson = lessons[currentLessonIndex];
  const questions = lesson.questions || [];
  if (!questions.length) return;
  currentQuestionIndex = (currentQuestionIndex + 1) % questions.length;
  renderQuestion();
  resetFeedbackAndSolution();
}

// ----- Events -----

submitBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);

answerInputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    checkAnswer();
  }
});

videoLinkEl.addEventListener("click", () => {
  alert(
    "Later this will open your Khan-style walkthrough for the current lesson. For now: grind the reps."
  );
});

// ----- Boot -----

initLessonNav();
initConversionFilter();
renderLesson();
