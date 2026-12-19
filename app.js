// Pura Perla – Clean Skin Ritual Advisor

// In-memory state (never saved or sent anywhere)
let currentQuestionIndex = 0;
let answers = {};

// Paste image paths or URLs here using "questionId:optionValue" from questions.js
const OPTION_IMAGES = {
  "skinType:normal": "https://skinandco.com/cdn/shop/collections/hf_20260720_090131_26e93b7c-4fcc-442d-b6a2-260e49888642.png?v=1784538224&width=2048",
  "skinType:combination": "https://cdn.shopify.com/s/files/1/0012/1657/7656/files/girl-with-natural-skin-healthy-skin-combination-skin-means-lactic-acid-hyaluronic-acid-dry-skin-hyaluronic-acid.jpg?v=1715981833",
  "skinType:dry": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc9CCUKFeG1_KPBAM9dopaAHHWuZ176Au7LTsR-qYmVA&s=10",
  "skinType:oily": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEwVSgNJQVn6q6b-Vbg5ZF-QgmJiYqjaCdfkwAYJF_LABvNapOt9AmF9Zz&s=10",
  "problems:acne": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSayrQLN7GBhPNE773CoHLqENr3maLWWT6UcRV_AHM7Gg&s=10",
  "problems:dehydrated": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjYOzt61fVGKaIo_SPS697GyFK0YW4q-ugh13pg9AP-g&s=10",
  "problems:pigment-spots": "https://www.epiphanydermatology.com/wp-content/uploads/2018/05/hyperpigmentation-treatment.jpg",
  "problems:pores": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStZvXjO8iWxXf6978kOJ7zEmWXMl21eOD2ZSue1pJDA4qdQI8h-bGk9o7V&s=10",
  "problems:fine-lines": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqLFQbnNmir-yceJnnFgzsBmXITYszdt11ou4M_AAafdfgokftHfRBu6s&s=10",
  "problems:dry-peeling": "https://livdermatology.com/wp-content/uploads/2025/11/Screenshot-2025-11-18-at-2.00.14-pm.png",
  "problems:sebum": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVllfZJPTJ5IDorel6Ru8YZfVXagtTVYz4X9SI2Uz6Nw&s=10",
  "problems:redness": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4JLciAV2f73dM0i1UTZpr5axt4GO8EOj9wLmBRtygZA&s=10",
  "problems:dull": "https://cdn.dermapure.com/Conditions/_436x436_crop_center-center_none_ns/350756/Concern_DullSkin_DarkCircles_hero.webp",
  "problems:acne-marks": "https://www.london-dermatology-centre.co.uk/blog/wp-content/uploads/2025/03/Acne-1-1.webp"
};
// Paste custom text for text-only cards here (leave empty to use option.label from questions.js)
const OPTION_TEXTS = {
  // "questionId:optionValue": { title: "", description: "" }
};

// Screen elements
const welcomeScreen = document.getElementById("welcome-screen");
const questionScreen = document.getElementById("question-screen");
const resultScreen = document.getElementById("result-screen");

// Question screen elements
const progressText = document.getElementById("progress-text");
const questionGroup = document.getElementById("question-group");
const progressBar = document.getElementById("progress-bar");
const questionText = document.getElementById("question-text");
const questionHint = document.getElementById("question-hint");
const optionsContainer = document.getElementById("options-container");
const errorMessage = document.getElementById("error-message");
const backBtn = document.getElementById("back-btn");
const nextBtn = document.getElementById("next-btn");

// Result screen elements
const resultTitle = document.getElementById("result-title");
const resultSubtitle = document.getElementById("result-subtitle");
const productsContainer = document.getElementById("products-container");
const missingNote = document.getElementById("missing-note");

// Action buttons
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

// Replay the gentle fade/slide entrance animation on an element
function replayStepAnimation(element) {
  element.classList.remove("step-enter");
  void element.offsetWidth;
  element.classList.add("step-enter");
}

// Show one screen and hide the other two
function showScreen(screenName) {
  welcomeScreen.classList.add("hidden");
  questionScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");

  if (screenName === "welcome") {
    welcomeScreen.classList.remove("hidden");
    replayStepAnimation(welcomeScreen);
  } else if (screenName === "question") {
    questionScreen.classList.remove("hidden");
    replayStepAnimation(questionScreen);
  } else if (screenName === "result") {
    resultScreen.classList.remove("hidden");
    replayStepAnimation(resultScreen);
  }
}

// Show a validation error message under the options
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
}

// Clear and hide the validation error message
function clearError() {
  errorMessage.textContent = "";
  errorMessage.classList.add("hidden");
}

// Check if an option value is currently selected for a question
function isOptionSelected(question, value) {
  const current = answers[question.id];
  if (question.multiple) {
    return Array.isArray(current) && current.includes(value);
  }
  return current === value;
}

// Save or toggle the user's answer for a question
function selectOption(question, value) {
  if (question.multiple) {
    const current = Array.isArray(answers[question.id]) ? answers[question.id] : [];
    if (current.includes(value)) {
      answers[question.id] = current.filter(item => item !== value);
    } else {
      answers[question.id] = [...current, value];
    }
  } else {
    answers[question.id] = value;
  }

  clearError();
  updateSelectedButtons(question);
}

// Update the visual selected state on all option buttons
function updateSelectedButtons(question) {
  const buttons = optionsContainer.querySelectorAll(".option-btn");
  buttons.forEach(btn => {
    const value = btn.dataset.value;
    if (isOptionSelected(question, value)) {
      btn.classList.add("selected");
      btn.setAttribute("aria-pressed", "true");
    } else {
      btn.classList.remove("selected");
      btn.setAttribute("aria-pressed", "false");
    }
  });
}

// Render the current question and its answer options
function renderQuestion() {
  const question = QUESTIONS[currentQuestionIndex];
  const number = currentQuestionIndex + 1;
  const total = QUESTIONS.length;
  const percent = Math.round((number / total) * 100);

  progressText.textContent = `Прашање ${number} од ${total}`;
  questionGroup.textContent = question.group;
  progressBar.style.width = `${percent}%`;
  questionText.textContent = question.text;

  if (question.multiple) {
    questionHint.classList.remove("hidden");
  } else {
    questionHint.classList.add("hidden");
  }

  optionsContainer.textContent = "";
  question.options.forEach(option => {
    const key = `${question.id}:${option.value}`;
    const imageSrc = OPTION_IMAGES[key] || option.image || "";
    const customText = OPTION_TEXTS[key] || {};

    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.value = option.value;

    if (imageSrc) {
      btn.className = "option-btn option-card-image";

      const img = document.createElement("img");
      img.className = "option-image";
      img.src = imageSrc;
      img.alt = option.label;
      btn.appendChild(img);

      const label = document.createElement("span");
      label.className = "option-label";
      label.textContent = option.label;
      btn.appendChild(label);
    } else {
      btn.className = "option-btn option-card-text";

      const title = document.createElement("span");
      title.className = "option-title";
      title.textContent = customText.title || option.label;
      btn.appendChild(title);

      if (customText.description) {
        const description = document.createElement("span");
        description.className = "option-description";
        description.textContent = customText.description;
        btn.appendChild(description);
      }
    }

    btn.addEventListener("click", () => selectOption(question, option.value));
    optionsContainer.appendChild(btn);
  });

  updateSelectedButtons(question);
  clearError();

  backBtn.disabled = currentQuestionIndex === 0;
  nextBtn.textContent = currentQuestionIndex === total - 1 ? "Прикажи рутина" : "Следно";

  replayStepAnimation(questionText);
  replayStepAnimation(optionsContainer);
}

// Check whether the user answered the given question
function hasAnswer(question) {
  const current = answers[question.id];
  if (question.multiple) {
    return Array.isArray(current) && current.length > 0;
  }
  return Boolean(current);
}

// Convert customer answers into true/false flags from rules.js
function getFlags(customerAnswers) {
  const data = customerAnswers || {};
  const problems = Array.isArray(data.problems) ? data.problems : [];

  return {
    oily: data.skinType === "oily",
    dry: data.skinType === "dry",
    tight: data.afterWash === "tight" || data.afterWash === "partly-tight",
    sensitive: data.sensitivity === "often" || data.sensitivity === "very",
    pores: problems.includes("pores"),
    peeling: problems.includes("dry-peeling"),
    spots: problems.includes("pigment-spots") || problems.includes("acne-marks"),
    blackheads: Boolean(data.blackheads) && data.blackheads !== "no",
    acneRed: data.acne === "red",
    acneWhiteOrNone: data.acne === "white" || data.acne === "none",
    anyAcne: problems.includes("acne") || (Boolean(data.acne) && data.acne !== "none"),
    under14: data.age === "under-14",
    over20: Boolean(data.age) && data.age !== "under-14" && data.age !== "14-20",
    shortRoutine: data.routineTime === "2-3-min",
    longRoutine: data.routineTime === "10-min"
  };
}

// Return the first matching routine set, or BASIC_ROUTINE as fallback
function getRoutine(customerAnswers) {
  if (customerAnswers && customerAnswers.skinType === "normal") {
    return BASIC_ROUTINE;
  }

  const flags = getFlags(customerAnswers);
  const match = ROUTINE_SETS.find(set => {
    const needsMet = set.needs.every(flag => flags[flag] === true);
    const mustNotMet = set.mustNot.every(flag => flags[flag] === false);
    return needsMet && mustNotMet;
  });

  return match || BASIC_ROUTINE;
}

// Look up real product objects from PRODUCTS for a routine
function getRoutineProducts(routine) {
  return routine.products
    .map(id => PRODUCTS.find(product => product.id === id))
    .filter(product => Boolean(product));
}

// Build a single product card element safely
function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  if (product.image) {
    const img = document.createElement("img");
    img.className = "product-image";
    img.src = product.image;
    img.alt = product.name;
    img.loading = "lazy";
    card.appendChild(img);
  }

  const header = document.createElement("div");
  header.className = "product-header";

  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = product.name;
  header.appendChild(name);

  if (product.inStock === false) {
    const badge = document.createElement("span");
    badge.className = "stock-badge";
    badge.textContent = "Нема на залиха";
    header.appendChild(badge);
  }

  card.appendChild(header);

  const collection = document.createElement("p");
  collection.className = "product-collection";
  collection.textContent = `Колекција: ${product.collection}`;
  card.appendChild(collection);

  const meta = document.createElement("div");
  meta.className = "product-meta";

  const link = document.createElement("a");
  link.className = "product-link";
  link.href = product.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Погледни на puraperla.mk";
  meta.appendChild(link);

  card.appendChild(meta);
  return card;
}

// Render the result screen for the chosen routine
function renderResults(routine) {
  if (routine.id === "basic") {
    resultTitle.textContent = "Основна рутина";
    if (answers.skinType === "normal") {
      resultSubtitle.textContent =
        "Вашата кожа е нормална, па затоа ви ја препорачуваме нашата основна рутина за секојдневна нега.";
    } else {
      resultSubtitle.textContent =
        "Според вашите одговори, ви ја препорачуваме нашата основна рутина за секојдневна нега.";
    }
  } else {
    resultTitle.textContent = `Препорачан сет бр. ${routine.id}`;
    resultSubtitle.textContent =
      "Рутина составена според вашите одговори за потребите на вашата кожа.";
  }

  productsContainer.textContent = "";
  const products = getRoutineProducts(routine);
  products.forEach(product => {
    productsContainer.appendChild(createProductCard(product));
  });

  if (Array.isArray(routine.missing) && routine.missing.length > 0) {
    missingNote.textContent =
      `Напомена: следните производи сè уште не се достапни во онлајн продавницата: ${routine.missing.join(", ")}.`;
    missingNote.classList.remove("hidden");
  } else {
    missingNote.textContent = "";
    missingNote.classList.add("hidden");
  }

  showScreen("result");
}

// Start the questionnaire from the first question
function startQuiz() {
  currentQuestionIndex = 0;
  answers = {};
  renderQuestion();
  showScreen("question");
}

// Return the final routine early if no remaining question can change it, or null
function getDecidedRoutine(customerAnswers, questionIndex) {
  if (customerAnswers.skinType === "normal") {
    return BASIC_ROUTINE;
  }

  const remaining = new Set(
    QUESTIONS.slice(questionIndex + 1).map(question => question.id)
  );
  const currentFlags = getFlags(customerAnswers);
  const canChange = {
    oily: remaining.has("skinType"),
    dry: remaining.has("skinType"),
    tight: remaining.has("afterWash"),
    sensitive: remaining.has("sensitivity"),
    pores: remaining.has("problems"),
    peeling: remaining.has("problems"),
    spots: remaining.has("problems"),
    blackheads: remaining.has("blackheads"),
    acneRed: remaining.has("acne"),
    acneWhiteOrNone: remaining.has("acne"),
    anyAcne: remaining.has("problems") || remaining.has("acne"),
    under14: remaining.has("age"),
    over20: remaining.has("age"),
    shortRoutine: remaining.has("routineTime"),
    longRoutine: remaining.has("routineTime")
  };

  const minFlag = flag => currentFlags[flag];
  const maxFlag = flag => currentFlags[flag] || canChange[flag];

  let hasEarlierPossible = false;
  for (const set of ROUTINE_SETS) {
    const possible =
      set.needs.every(flag => maxFlag(flag)) &&
      set.mustNot.every(flag => !minFlag(flag));

    if (!possible) {
      continue;
    }

    const guaranteed =
      set.needs.every(flag => minFlag(flag)) &&
      set.mustNot.every(flag => !maxFlag(flag));

    if (!hasEarlierPossible && guaranteed) {
      return set;
    }
    hasEarlierPossible = true;
  }

  // No routine set can possibly match anymore, so BASIC_ROUTINE is guaranteed
  return hasEarlierPossible ? null : BASIC_ROUTINE;
}

// Handle Next button: validate, stop early once decided, or advance
function handleNext() {
  const question = QUESTIONS[currentQuestionIndex];

  if (!hasAnswer(question)) {
    showError("Ве молиме изберете барем еден одговор пред да продолжите.");
    return;
  }

  const decidedRoutine = getDecidedRoutine(answers, currentQuestionIndex);
  if (decidedRoutine) {
    renderResults(decidedRoutine);
    return;
  }

  if (currentQuestionIndex < QUESTIONS.length - 1) {
    currentQuestionIndex += 1;
    renderQuestion();
  } else {
    renderResults(getRoutine(answers));
  }
}

// Handle Back button navigation
function handleBack() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex -= 1;
    renderQuestion();
  }
}

// Reset state and return to the welcome screen
function handleRestart() {
  currentQuestionIndex = 0;
  answers = {};
  showScreen("welcome");
}

// Connect button event listeners
startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", handleNext);
backBtn.addEventListener("click", handleBack);
restartBtn.addEventListener("click", handleRestart);
