const QUESTIONS = [
  {
    id: 1,
    section: "Запознај ја својата кожа",
    question: "Како би го опишале вашиот тип на кожа?",
    multi: false,
    options: [
      { label: "Нормална", image: "assets/images/q1_1.png" },
      { label: "Сува", image: "assets/images/q1_2.png" },
      { label: "Масна", image: "assets/images/q1_3.png" },
      { label: "Комбинирана", image: "assets/images/q1_4.png" },
      { label: "Не сум сигурен/сигурна", image: "assets/images/q1_5.png" }
    ]
  },
  {
    id: 2,
    section: "Запознај ја својата кожа",
    question: "Како се чувствува вашата кожа по миење на лицето?",
    multi: false,
    options: [
      { label: "Затегната и сува", image: "assets/images/q2_1.png" },
      { label: "Мека и комфорна", image: "assets/images/q2_2.png" },
      { label: "Брзо станува мрсна", image: "assets/images/q2_3.png" },
      { label: "Затегнатост на одредени делови", image: "assets/images/q2_4.png" }
    ]
  },
  {
    id: 3,
    section: "Запознај ја својата кожа",
    question: "Како би ја опишале чувствителноста на вашата кожа?",
    multi: false,
    options: [
      { label: "Не е чувствителна", image: "assets/images/q3_1.png" },
      { label: "Понекогаш реагира", image: "assets/images/q3_2.png" },
      { label: "Често има црвенило или иритации", image: "assets/images/q3_3.png" },
      { label: "Многу е чувствителна", image: "assets/images/q3_4.png" }
    ]
  },
  {
    id: 4,
    section: "Што најмногу ве загрижува кај вашата кожа?",
    question: "Кои се вашите главни проблеми со кожата?",
    multi: true,
    options: [
      { label: "Акни", image: "assets/images/q4_1.png" },
      { label: "Проширени пори", image: "assets/images/q4_2.png" },
      { label: "Прекумерно лачење себум", image: "assets/images/q4_3.png" },
      { label: "Дехидрираност", image: "assets/images/q4_4.png" },
      { label: "Сувост и лупење", image: "assets/images/q4_5.png" },
      { label: "Црвенило", image: "assets/images/q4_6.png" },
      { label: "Пигментација", image: "assets/images/q4_7.png" },
      { label: "Брчки", image: "assets/images/q4_8.png" },
      { label: "Недостаток на сјај", image: "assets/images/q4_9.png" },
      { label: "Дамки од стари акни", image: "assets/images/q4_10.png" }
    ]
  },
  {
    id: 5,
    section: "Што најмногу ве загрижува кај вашата кожа?",
    question: "Што најмногу сакате да подобрите кај вашата кожа?",
    multi: false,
    options: [
      { label: "Хидратација", image: "assets/images/q5_1.png" },
      { label: "Помалку неправилности", image: "assets/images/q5_2.png" },
      { label: "Помалку мрсна кожа", image: "assets/images/q5_3.png" },
      { label: "Помазна кожа", image: "assets/images/q5_4.png" },
      { label: "Порамномерен тен", image: "assets/images/q5_5.png" },
      { label: "Повеќе сјај", image: "assets/images/q5_6.png" }
    ]
  },
  {
    id: 6,
    section: "Што најмногу ве загрижува кај вашата кожа?",
    question: "Дали имате проблем со затнати пори и црнки?",
    multi: false,
    options: [
      { label: "Многу често", image: "assets/images/q6_1.png" },
      { label: "Повремено", image: "assets/images/q6_2.png" },
      { label: "Само во Т-зоната", image: "assets/images/q6_3.png" },
      { label: "Не", image: "assets/images/q6_4.png" }
    ]
  },
  {
    id: 7,
    section: "Што најмногу ве загрижува кај вашата кожа?",
    question: "Доколку имате акни, како би ги опишале?",
    multi: false,
    options: [
      { label: "Црвени и болни", image: "assets/images/q7_1.png" },
      { label: "Бели и невоспалени", image: "assets/images/q7_2.png" },
      { label: "Немам акни", image: "assets/images/q7_3.png" }
    ]
  },
  {
    id: 8,
    section: "Хидратација и заштита",
    question: "Дали чувствувате дека вашата кожа е дехидрирана?",
    multi: false,
    options: [
      { label: "Речиси постојано", image: "assets/images/q8_1.png" },
      { label: "Повремено", image: "assets/images/q8_2.png" },
      { label: "Само по миење", image: "assets/images/q8_3.png" },
      { label: "Не", image: "assets/images/q8_4.png" }
    ]
  },
  {
    id: 9,
    section: "Хидратација и заштита",
    question: "Како реагира вашата кожа на временските промени?",
    multi: false,
    options: [
      { label: "Се суши во зима", image: "assets/images/q9_1.png" },
      { label: "Станува помасна во лето", image: "assets/images/q9_2.png" },
      { label: "Се иритира од ветер и студ", image: "assets/images/q9_3.png" },
      { label: "Нема значајни промени", image: "assets/images/q9_4.png" }
    ]
  },
  {
    id: 10,
    section: "Хидратација и заштита",
    question: "Дали секојдневно користите крема со SPF?",
    multi: false,
    options: [
      { label: "Секој ден", image: "assets/images/q10_1.png" },
      { label: "Само при изложување на сонце", image: "assets/images/q10_2.png" },
      { label: "Повремено", image: "assets/images/q10_3.png" },
      { label: "Не користам", image: "assets/images/q10_4.png" }
    ]
  },
  {
    id: 11,
    section: "Возраст и цели на негата",
    question: "Во која возрасна група припаѓате?",
    multi: false,
    options: [
      { label: "Под 14", image: "assets/images/q11_1.png" },
      { label: "14–20", image: "assets/images/q11_2.png" },
      { label: "20–29", image: "assets/images/q11_3.png" },
      { label: "30–39", image: "assets/images/q11_4.png" },
      { label: "40–49", image: "assets/images/q11_5.png" },
      { label: "50–59", image: "assets/images/q11_6.png" },
      { label: "Над 60", image: "assets/images/q11_7.png" }
    ]
  },
  {
    id: 12,
    section: "Возраст и цели на негата",
    question: "Кој е вашиот главен приоритет во негата на кожата?",
    multi: false,
    options: [
      { label: "Превенција", image: "assets/images/q12_1.png" },
      { label: "Хидратација", image: "assets/images/q12_2.png" },
      { label: "Контрола на акни", image: "assets/images/q12_3.png" },
      { label: "Анти-ејџ", image: "assets/images/q12_4.png" },
      { label: "Осветлување на тенот", image: "assets/images/q12_5.png" },
      { label: "Смирување чувствителна кожа", image: "assets/images/q12_6.png" }
    ]
  },
  {
    id: 13,
    section: "Вашите навики за нега",
    question: "Колку чекори во негата на лицето практикувате моментално?",
    multi: false,
    options: [
      { label: "Само миење", image: "assets/images/q13_1.png" },
      { label: "Миење и крема", image: "assets/images/q13_2.png" },
      { label: "Миење, серум и крема", image: "assets/images/q13_3.png" },
      { label: "Целосна утринска и вечерна рутина", image: "assets/images/q13_4.png" }
    ]
  },
  {
    id: 14,
    section: "Вашите навики за нега",
    question: "Каква текстура на производи преферирате?",
    multi: false,
    options: [
      { label: "Лесни гелови", image: "assets/images/q14_1.png" },
      { label: "Свиленкасти серуми", image: "assets/images/q14_2.png" },
      { label: "Богати креми", image: "assets/images/q14_3.png" },
      { label: "Без посебна преференција", image: "assets/images/q14_4.png" }
    ]
  },
  {
    id: 15,
    section: "Вашите навики за нега",
    question: "Колку време сакате да посветувате на дневната нега?",
    multi: false,
    options: [
      { label: "2–3 минути", image: "assets/images/q15_1.png" },
      { label: "5 минути", image: "assets/images/q15_2.png" },
      { label: "10 или повеќе минути", image: "assets/images/q15_3.png" }
    ]
  }
];

const SKIN_TYPE_PROFILES = {
  normal: {
    title: "Нормална / балансирана кожа",
    description:
      "Нема изразена сувост или прекумерно лачење себум; кожата е комфорна по миење."
  },
  dry: {
    title: "Сува кожа",
    description:
      "Чувство на затегнатост; сувост и лупење; честа дехидрираност."
  },
  oily: {
    title: "Масна кожа",
    description:
      "Брзо добива сјај; зголемено лачење себум; проширени пори и чести црнки."
  },
  combination: {
    title: "Комбинирана кожа",
    description:
      "Масна Т-зона, а нормални или суви образи; различно чувство на кожата во различни делови."
  }
};

const state = {
  currentIndex: 0,
  answers: {} // { [questionId]: string | string[] }
};

const el = {
  quizHeader: document.getElementById("quiz-header"),
  sectionLabel: document.getElementById("section-label"),
  stepCounter: document.getElementById("step-counter"),
  progressTrack: document.getElementById("progress-track"),
  progressFill: document.getElementById("progress-fill"),
  questionStage: document.getElementById("question-stage"),
  questionTitle: document.getElementById("question-title"),
  questionHint: document.getElementById("question-hint"),
  answersGrid: document.getElementById("answers-grid"),
  btnBack: document.getElementById("btn-back"),
  btnNext: document.getElementById("btn-next"),
  resultStage: document.getElementById("result-stage"),
  resultTitle: document.getElementById("result-title"),
  resultSummary: document.getElementById("result-summary"),
  resultDetailsGrid: document.getElementById("result-details-grid"),
  btnReview: document.getElementById("btn-review"),
  btnRestart: document.getElementById("btn-restart")
};

function getGridClass(count) {
  if (count === 3 || count === 6) return "cols-3";
  if (count === 5) return "cols-5";
  return "cols-4";
}

function isOptionSelected(question, label) {
  const saved = state.answers[question.id];
  if (question.multi) {
    return Array.isArray(saved) && saved.includes(label);
  }
  return saved === label;
}

function hasAnswerForCurrent() {
  const q = QUESTIONS[state.currentIndex];
  const saved = state.answers[q.id];
  if (q.multi) {
    return Array.isArray(saved) && saved.length > 0;
  }
  return typeof saved === "string" && saved.length > 0;
}

function toggleAnswer(question, label) {
  if (question.multi) {
    const current = Array.isArray(state.answers[question.id])
      ? [...state.answers[question.id]]
      : [];
    const idx = current.indexOf(label);
    if (idx === -1) {
      current.push(label);
    } else {
      current.splice(idx, 1);
    }
    state.answers[question.id] = current;
  } else {
    state.answers[question.id] = label;
  }
  renderQuestion();
}

function renderQuestion() {
  const q = QUESTIONS[state.currentIndex];
  const total = QUESTIONS.length;
  const step = state.currentIndex + 1;

  el.quizHeader.hidden = false;
  el.questionStage.hidden = false;
  el.resultStage.hidden = true;

  el.sectionLabel.textContent = q.section;
  el.stepCounter.textContent = `Прашање ${step} од ${total}`;
  el.progressTrack.setAttribute("aria-valuenow", String(step));
  el.progressFill.style.width = `${(step / total) * 100}%`;

  el.questionTitle.textContent = q.question;
  el.questionHint.hidden = !q.multi;

  el.answersGrid.className = `answers-grid ${getGridClass(q.options.length)}`;
  el.answersGrid.innerHTML = "";

  q.options.forEach((opt) => {
    const selected = isOptionSelected(q, opt.label);
    const card = document.createElement("button");
    card.type = "button";
    card.className = `answer-card${selected ? " is-selected" : ""}`;
    card.setAttribute("role", q.multi ? "checkbox" : "radio");
    card.setAttribute("aria-checked", String(selected));

    card.innerHTML = `
      <div class="answer-image-wrap">
        <img class="answer-image" src="${opt.image}" alt="${opt.label}" loading="eager" />
        <span class="answer-check" aria-hidden="true">
          <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </span>
      </div>
      <span class="answer-text">${opt.label}</span>
    `;

    card.addEventListener("click", () => toggleAnswer(q, opt.label));
    el.answersGrid.appendChild(card);
  });

  el.btnBack.disabled = state.currentIndex === 0;
  el.btnNext.disabled = !hasAnswerForCurrent();
  el.btnNext.textContent = step === total ? "Види резултат" : "Следно";
}

function classifySkinType() {
  const scores = { normal: 0, dry: 0, oily: 0, combination: 0 };
  const a = state.answers;

  // Q1: Self-reported type
  if (a[1] === "Нормална") scores.normal += 2;
  if (a[1] === "Сува") scores.dry += 2;
  if (a[1] === "Масна") scores.oily += 2;
  if (a[1] === "Комбинирана") scores.combination += 2;

  // Q2: Feel after washing
  if (a[2] === "Мека и комфорна") scores.normal += 3;
  if (a[2] === "Затегната и сува") scores.dry += 3;
  if (a[2] === "Брзо станува мрсна") scores.oily += 3;
  if (a[2] === "Затегнатост на одредени делови") scores.combination += 3;

  // Q4: Main skin concerns (multi)
  const q4 = Array.isArray(a[4]) ? a[4] : [];
  if (q4.includes("Прекумерно лачење себум")) scores.oily += 2;
  if (q4.includes("Проширени пори")) scores.oily += 1.5;
  if (q4.includes("Акни")) scores.oily += 1;
  if (q4.includes("Сувост и лупење")) scores.dry += 2.5;
  if (q4.includes("Дехидрираност")) scores.dry += 1.5;

  // Q5: What to improve
  if (a[5] === "Хидратација") scores.dry += 1.5;
  if (a[5] === "Помалку мрсна кожа") scores.oily += 2;

  // Q6: Clogged pores and blackheads
  if (a[6] === "Многу често") scores.oily += 2.5;
  if (a[6] === "Само во Т-зоната") scores.combination += 3;
  if (a[6] === "Повремено") scores.combination += 1;
  if (a[6] === "Не") scores.normal += 1.5;

  // Q8: Dehydrated feeling
  if (a[8] === "Речиси постојано") scores.dry += 2;
  if (a[8] === "Само по миење") scores.dry += 1;
  if (a[8] === "Не") scores.normal += 1;

  // Q9: Weather reaction
  if (a[9] === "Се суши во зима") scores.dry += 1.5;
  if (a[9] === "Станува помасна во лето") {
    scores.oily += 1;
    scores.combination += 1;
  }
  if (a[9] === "Нема значајни промени") scores.normal += 1.5;

  const sorted = Object.entries(scores).sort((x, y) => y[1] - x[1]);
  return SKIN_TYPE_PROFILES[sorted[0][0]];
}

function renderResult() {
  const profile = classifySkinType();
  const a = state.answers;
  const q4List = Array.isArray(a[4]) && a[4].length ? a[4].join(", ") : "—";

  el.quizHeader.hidden = true;
  el.questionStage.hidden = true;
  el.resultStage.hidden = false;

  el.resultTitle.textContent = profile.title;
  el.resultSummary.textContent = profile.description;

  const details = [
    { label: "Чувствителност", value: a[3] || "—" },
    { label: "Главни проблеми", value: q4List },
    { label: "Главен приоритет", value: a[12] || "—" },
    { label: "Дневна SPF заштита", value: a[10] || "—" },
    { label: "Преферирана текстура", value: a[14] || "—" },
    { label: "Време за дневна нега", value: a[15] || "—" }
  ];

  el.resultDetailsGrid.innerHTML = details
    .map(
      (item) => `
      <div class="result-detail-card">
        <div class="result-detail-label">${item.label}</div>
        <div class="result-detail-value">${item.value}</div>
      </div>
    `
    )
    .join("");
}

el.btnBack.addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex -= 1;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

el.btnNext.addEventListener("click", () => {
  if (!hasAnswerForCurrent()) return;
  if (state.currentIndex < QUESTIONS.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    renderResult();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

el.btnReview.addEventListener("click", () => {
  state.currentIndex = 0;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

el.btnRestart.addEventListener("click", () => {
  state.currentIndex = 0;
  state.answers = {};
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

renderQuestion();
