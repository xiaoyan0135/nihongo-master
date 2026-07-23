/* ═══════════════════════════════════════════════════════════════════════════
   QUIZ.JS — Sistem Quiz JLPT Lengkap (30 Soal Random per Level, Multi-bahasa)
   ═══════════════════════════════════════════════════════════════════════════ */

import { getTranslation, getCurrentLang, applyTranslations } from "./translations.js";

const TOTAL_QUESTIONS = 30;
const TIME_PER_QUESTION = 20;
const SCORE_PER_QUESTION = 10;

// State
let selectedCategory = null;
let selectedLevel = "N5";
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let correct = 0;
let wrong = 0;
let timerInterval = null;
let timeLeft = TIME_PER_QUESTION;
let answers = [];
let history = JSON.parse(localStorage.getItem("quizHistory") || "[]");

// DOM Elements
const $ = (id) => document.getElementById(id);

// ==================== I18N HELPERS ====================
// Bank soal (quiz-data.js) kini punya terjemahan penuh untuk semua 10 bahasa
// yang didukung translations.js, jadi tidak perlu fallback lagi.
function getQuizDataLang() {
  return getCurrentLang();
}

function tpl(key, vars) {
  let str = getTranslation(key);
  for (const [k, v] of Object.entries(vars)) {
    str = str.replace(`{${k}}`, v);
  }
  return str;
}

function getCategoryName(cat) {
  return getTranslation(`quiz_cat_${cat}`) || cat;
}

function getCategoryShortName(cat) {
  return getTranslation(`quiz_cat_short_${cat}`) || cat;
}

// Ambil teks pilihan jawaban sesuai bahasa data (id/en).
// Kanji/Grammar/Reading: choices berupa array Jepang (universal, tidak berubah).
// Vocab: choices berupa objek {id:[...], en:[...]}.
function getChoices(q) {
  if (Array.isArray(q.choices)) return q.choices;
  return q.choices[getQuizDataLang()] || q.choices.en;
}

// Ambil teks instruksi soal.
// Reading: q.text sudah bahasa Jepang (bagian dari materi ujian, universal).
// Vocab/Kanji/Grammar: q.textKey merujuk ke key i18n.
function getQuestionText(q) {
  if (q.text) return q.text;
  if (q.textKey) return getTranslation(q.textKey);
  return "";
}

// Ambil teks pembahasan (detail).
// Vocab tidak punya field detail tersimpan -> di-generate otomatis dari jp+reading+jawaban benar.
// Kanji/Grammar/Reading: detail berupa objek {id, en}.
function getDetail(q, choices) {
  if (q.detail) {
    return q.detail[getQuizDataLang()] || q.detail.en;
  }
  const readingPart = q.reading ? ` (${q.reading})` : "";
  return `${q.jp}${readingPart} = ${choices[q.answer]}`;
}

// Locale untuk format tanggal riwayat quiz
const DATE_LOCALES = {
  id: "id-ID", en: "en-US", ja: "ja-JP", zh: "zh-CN", ko: "ko-KR",
  vi: "vi-VN", my: "my-MM", ne: "ne-NP", ru: "ru-RU", si: "si-LK",
};
function getDateLocale() {
  return DATE_LOCALES[getCurrentLang()] || "en-US";
}

// Helper: Acak soal
function getRandomQuestions(pool, count) {
  if (!pool || pool.length === 0) return [];
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

// Tampilkan screen
function showScreen(screenId) {
  document
    .querySelectorAll(".screen")
    .forEach((s) => s.classList.remove("active"));
  $(screenId).classList.add("active");
}

// Update statistik kategori
function updateCategoryStats() {
  const categories = ["vocab", "kanji", "grammar", "reading"];
  const unit = getTranslation("quiz_questionUnit");
  categories.forEach((cat) => {
    const statEl = $(`stat-${cat}`);
    if (statEl) statEl.textContent = `${TOTAL_QUESTIONS} ${unit} (JLPT)`;
  });
}

// Inisialisasi pilihan kategori
function initCategorySelection() {
  const catBtns = document.querySelectorAll(".cat-btn");
  catBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      catBtns.forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedCategory = btn.dataset.cat;
      $("startBtn").disabled = false;
    });
  });
}

// Inisialisasi pilihan level
function initLevelSelection() {
  const lvlBtns = document.querySelectorAll(".lvl-btn");
  lvlBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      lvlBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedLevel = btn.dataset.lvl;
    });
  });
}

// Mulai quiz
function startQuiz() {
  if (!selectedCategory) return;

  const pool = QUESTIONS[selectedCategory]?.[selectedLevel];
  if (!pool || pool.length === 0) {
    alert(
      tpl("quiz_notAvailable", { cat: selectedCategory, lvl: selectedLevel }),
    );
    return;
  }

  const actualTotal = Math.min(pool.length, TOTAL_QUESTIONS);
  currentQuestions = getRandomQuestions(pool, actualTotal);
  currentIndex = 0;
  score = 0;
  correct = 0;
  wrong = 0;
  answers = [];

  $("quizCatBadge").textContent = getCategoryName(selectedCategory);
  $("quizLvlBadge").textContent = selectedLevel;
  $("quizCounter").textContent = `1 / ${currentQuestions.length}`;
  $("headerScore").textContent = `0 ${getTranslation("quiz_ptUnit")}`;

  showScreen("screenQuiz");
  loadQuestion();
}

// Load soal
function loadQuestion() {
  if (currentIndex >= currentQuestions.length) {
    showResult();
    return;
  }

  const q = currentQuestions[currentIndex];
  const choices = getChoices(q);

  $("quizCounter").textContent =
    `${currentIndex + 1} / ${currentQuestions.length}`;
  $("progressFill").style.width =
    `${(currentIndex / currentQuestions.length) * 100}%`;
  $("questionJp").textContent = q.jp;
  $("questionReading").textContent = q.reading || "";
  $("questionText").textContent = getQuestionText(q);

  // Acak pilihan
  const indices = [0, 1, 2, 3];
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  const correctNew = indices.indexOf(q.answer);

  const grid = $("choicesGrid");
  grid.innerHTML = "";
  const prefixes = ["A", "B", "C", "D"];

  indices.forEach((origIdx, newIdx) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.innerHTML = `<span class="choice-prefix">${prefixes[newIdx]}</span>${choices[origIdx]}`;
    btn.dataset.correct = newIdx === correctNew ? "1" : "0";
    btn.onclick = () => handleAnswer(btn, q, choices);
    grid.appendChild(btn);
  });

  const fb = $("feedbackBox");
  fb.classList.remove("show", "correct-fb", "wrong-fb");
  startTimer();
}

// Timer
function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  timeLeft = TIME_PER_QUESTION;
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timeoutAnswer();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const pct = (timeLeft / TIME_PER_QUESTION) * 100;
  const bar = $("timerBar");
  const num = $("timerNum");
  if (bar) bar.style.width = `${pct}%`;
  if (num) num.textContent = timeLeft;

  const warn = timeLeft <= 10 && timeLeft > 5;
  const danger = timeLeft <= 5;
  if (bar)
    bar.className = `timer-bar${danger ? " danger" : warn ? " warn" : ""}`;
  if (num)
    num.className = `timer-num${danger ? " danger" : warn ? " warn" : ""}`;
}

function timeoutAnswer() {
  disableChoices();
  const q = currentQuestions[currentIndex];
  const choices = getChoices(q);
  const correctBtn = document.querySelector('.choice-btn[data-correct="1"]');
  if (correctBtn) correctBtn.classList.add("correct");
  answers.push({
    correct: false,
    userAnswer: getTranslation("quiz_timeUp"),
    correctAnswer: choices[q.answer],
  });
  wrong++;
  showFeedback(false, q, choices, getTranslation("quiz_timeUpFeedback"));
}

// Handle jawaban
function handleAnswer(btn, q, choices) {
  if (timerInterval) clearInterval(timerInterval);
  disableChoices();
  const isCorrect = btn.dataset.correct === "1";

  if (isCorrect) {
    btn.classList.add("correct");
    score += SCORE_PER_QUESTION;
    correct++;
    $("headerScore").textContent = `${score} ${getTranslation("quiz_ptUnit")}`;
    $("headerScore").classList.add("bump");
    setTimeout(() => $("headerScore").classList.remove("bump"), 300);
  } else {
    btn.classList.add("wrong");
    const correctBtn = document.querySelector('.choice-btn[data-correct="1"]');
    if (correctBtn) correctBtn.classList.add("correct");
    wrong++;
  }

  const selectedText = btn.textContent.replace(/^[A-D]/, "").trim();
  answers.push({
    correct: isCorrect,
    userAnswer: selectedText,
    correctAnswer: choices[q.answer],
  });
  showFeedback(isCorrect, q, choices);
}

function disableChoices() {
  document
    .querySelectorAll(".choice-btn")
    .forEach((btn) => (btn.disabled = true));
}

function showFeedback(isCorrect, q, choices, overrideMsg = "") {
  const fb = $("feedbackBox");
  fb.classList.remove("correct-fb", "wrong-fb");
  fb.classList.add(isCorrect ? "correct-fb" : "wrong-fb", "show");
  const icon = $("feedbackIcon");
  icon.textContent = isCorrect ? "✓" : "✗";
  icon.className = `feedback-icon ${isCorrect ? "correct" : "wrong"}`;
  $("feedbackMsg").textContent =
    overrideMsg ||
    (isCorrect
      ? getTranslation("quiz_correctFeedback")
      : getTranslation("quiz_wrongFeedback"));
  $("feedbackDetail").textContent = getDetail(q, choices);
  const isLast = currentIndex === currentQuestions.length - 1;
  $("nextBtn").textContent = isLast
    ? getTranslation("quiz_seeResultBtn")
    : getTranslation("quiz_nextBtn");
}

// Next
$("nextBtn").addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= currentQuestions.length) {
    showResult();
  } else {
    loadQuestion();
  }
});

// Hasil
function showResult() {
  if (timerInterval) clearInterval(timerInterval);
  $("progressFill").style.width = "100%";

  const accuracy = Math.round((correct / currentQuestions.length) * 100);
  const badge =
    accuracy >= 80
      ? "🏆"
      : accuracy >= 60
        ? "⭐"
        : accuracy >= 40
          ? "📚"
          : "💪";
  const title =
    accuracy === 100
      ? getTranslation("quiz_resultPerfect")
      : accuracy >= 80
        ? getTranslation("quiz_resultExcellent")
        : accuracy >= 60
          ? getTranslation("quiz_resultGood")
          : getTranslation("quiz_resultKeepPracticing");

  $("resultBadge").textContent = badge;
  $("resultTitle").textContent = title;

  $("resultSub").textContent = tpl("quiz_resultSub", {
    cat: getCategoryName(selectedCategory),
    lvl: selectedLevel,
    n: currentQuestions.length,
  });
  $("statScore").textContent = score;
  $("statCorrect").textContent = correct;
  $("statWrong").textContent = wrong;
  $("statAccuracy").textContent = `${accuracy}%`;

  // Review
  const answerLabel = getTranslation("quiz_answerLabel");
  const correctAnswerLabel = getTranslation("quiz_correctAnswerLabel");
  const reviewList = $("reviewList");
  reviewList.innerHTML = "";
  answers.forEach((a, i) => {
    const q = currentQuestions[i];
    const div = document.createElement("div");
    div.className = `review-item ${a.correct ? "correct" : "wrong"}`;
    div.innerHTML = `
      <div class="review-dot">${a.correct ? "✓" : "✗"}</div>
      <div>
        <div class="review-q">${q.jp} ${q.reading ? `(${q.reading})` : ""}</div>
        <div class="review-ans">${!a.correct ? `<span class="wrong-ans">${answerLabel} ${a.userAnswer || "-"}</span><br>` : ""}${correctAnswerLabel} <span>${a.correctAnswer}</span></div>
      </div>
    `;
    reviewList.appendChild(div);
  });

  // History
  const entry = {
    date: new Date().toLocaleDateString(getDateLocale()),
    time: new Date().toLocaleTimeString(),
    cat: selectedCategory,
    lvl: selectedLevel,
    score: score,
    correct: correct,
    total: currentQuestions.length,
    accuracy: accuracy,
  };
  history.unshift(entry);
  if (history.length > 15) history.pop();
  localStorage.setItem("quizHistory", JSON.stringify(history));

  const historyList = $("historyList");
  historyList.innerHTML = "";
  history.slice(0, 10).forEach((h) => {
    const short = getCategoryShortName(h.cat);
    const div = document.createElement("div");
    div.className = "history-item";
    div.innerHTML = `<span class="history-meta">${h.date} · ${short} ${h.lvl}</span><span class="history-score">${h.score} ${getTranslation("quiz_ptUnit")} (${h.correct}/${h.total})</span>`;
    historyList.appendChild(div);
  });

  showScreen("screenResult");
}

// Tombol
$("retryBtn").addEventListener("click", startQuiz);
$("backCatBtn").addEventListener("click", () => showScreen("screenCategory"));
$("startBtn").addEventListener("click", startQuiz);

// Isi teks panel info & skor header yang butuh nilai dinamis (angka)
function updateStaticTexts() {
  $("headerScore").textContent = `0 ${getTranslation("quiz_ptUnit")}`;
  $("infoQuestionsPerQuiz").textContent = tpl("quiz_infoQuestionsPerQuiz", {
    n: TOTAL_QUESTIONS,
  });
  $("infoTimePerQuestion").textContent = tpl("quiz_infoTimePerQuestion", {
    n: TIME_PER_QUESTION,
  });
  $("infoScorePerQuestion").textContent = tpl("quiz_infoScorePerQuestion", {
    n: SCORE_PER_QUESTION,
  });
}

// Init
function init() {
  applyTranslations();
  updateStaticTexts();
  initCategorySelection();
  initLevelSelection();
  updateCategoryStats();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
