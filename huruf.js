/* ========================================
   HURUF.JS - Belajar Hiragana & Katakana (Lengkap)
   ======================================== */

import { applyTranslations, getTranslation } from "./translations.js";

// ==================== DATA HIRAGANA (LENGKAP) ====================
const HIRAGANA_DATA = [
  // Basic 46
  { kana: "あ", romaji: "a", group: "Basic a-i-u-e-o" },
  { kana: "い", romaji: "i", group: "Basic a-i-u-e-o" },
  { kana: "う", romaji: "u", group: "Basic a-i-u-e-o" },
  { kana: "え", romaji: "e", group: "Basic a-i-u-e-o" },
  { kana: "お", romaji: "o", group: "Basic a-i-u-e-o" },
  { kana: "か", romaji: "ka", group: "Basic K" },
  { kana: "き", romaji: "ki", group: "Basic K" },
  { kana: "く", romaji: "ku", group: "Basic K" },
  { kana: "け", romaji: "ke", group: "Basic K" },
  { kana: "こ", romaji: "ko", group: "Basic K" },
  { kana: "さ", romaji: "sa", group: "Basic S" },
  { kana: "し", romaji: "shi", group: "Basic S" },
  { kana: "す", romaji: "su", group: "Basic S" },
  { kana: "せ", romaji: "se", group: "Basic S" },
  { kana: "そ", romaji: "so", group: "Basic S" },
  { kana: "た", romaji: "ta", group: "Basic T" },
  { kana: "ち", romaji: "chi", group: "Basic T" },
  { kana: "つ", romaji: "tsu", group: "Basic T" },
  { kana: "て", romaji: "te", group: "Basic T" },
  { kana: "と", romaji: "to", group: "Basic T" },
  { kana: "な", romaji: "na", group: "Basic N" },
  { kana: "に", romaji: "ni", group: "Basic N" },
  { kana: "ぬ", romaji: "nu", group: "Basic N" },
  { kana: "ね", romaji: "ne", group: "Basic N" },
  { kana: "の", romaji: "no", group: "Basic N" },
  { kana: "は", romaji: "ha", group: "Basic H" },
  { kana: "ひ", romaji: "hi", group: "Basic H" },
  { kana: "ふ", romaji: "fu", group: "Basic H" },
  { kana: "へ", romaji: "he", group: "Basic H" },
  { kana: "ほ", romaji: "ho", group: "Basic H" },
  { kana: "ま", romaji: "ma", group: "Basic M" },
  { kana: "み", romaji: "mi", group: "Basic M" },
  { kana: "む", romaji: "mu", group: "Basic M" },
  { kana: "め", romaji: "me", group: "Basic M" },
  { kana: "も", romaji: "mo", group: "Basic M" },
  { kana: "や", romaji: "ya", group: "Basic Y" },
  { kana: "ゆ", romaji: "yu", group: "Basic Y" },
  { kana: "よ", romaji: "yo", group: "Basic Y" },
  { kana: "ら", romaji: "ra", group: "Basic R" },
  { kana: "り", romaji: "ri", group: "Basic R" },
  { kana: "る", romaji: "ru", group: "Basic R" },
  { kana: "れ", romaji: "re", group: "Basic R" },
  { kana: "ろ", romaji: "ro", group: "Basic R" },
  { kana: "わ", romaji: "wa", group: "Basic W" },
  { kana: "を", romaji: "wo", group: "Basic W" },
  { kana: "ん", romaji: "n", group: "Basic N (akhir)" },

  // Dakuon (Tenten) - 濁点
  { kana: "が", romaji: "ga", group: "Dakuon G" },
  { kana: "ぎ", romaji: "gi", group: "Dakuon G" },
  { kana: "ぐ", romaji: "gu", group: "Dakuon G" },
  { kana: "げ", romaji: "ge", group: "Dakuon G" },
  { kana: "ご", romaji: "go", group: "Dakuon G" },
  { kana: "ざ", romaji: "za", group: "Dakuon Z" },
  { kana: "じ", romaji: "ji", group: "Dakuon Z" },
  { kana: "ず", romaji: "zu", group: "Dakuon Z" },
  { kana: "ぜ", romaji: "ze", group: "Dakuon Z" },
  { kana: "ぞ", romaji: "zo", group: "Dakuon Z" },
  { kana: "だ", romaji: "da", group: "Dakuon D" },
  { kana: "ぢ", romaji: "ji", group: "Dakuon D" },
  { kana: "づ", romaji: "zu", group: "Dakuon D" },
  { kana: "で", romaji: "de", group: "Dakuon D" },
  { kana: "ど", romaji: "do", group: "Dakuon D" },
  { kana: "ば", romaji: "ba", group: "Dakuon B" },
  { kana: "び", romaji: "bi", group: "Dakuon B" },
  { kana: "ぶ", romaji: "bu", group: "Dakuon B" },
  { kana: "べ", romaji: "be", group: "Dakuon B" },
  { kana: "ぼ", romaji: "bo", group: "Dakuon B" },

  // Handakuon (Maru) - 半濁点
  { kana: "ぱ", romaji: "pa", group: "Handakuon P" },
  { kana: "ぴ", romaji: "pi", group: "Handakuon P" },
  { kana: "ぷ", romaji: "pu", group: "Handakuon P" },
  { kana: "ぺ", romaji: "pe", group: "Handakuon P" },
  { kana: "ぽ", romaji: "po", group: "Handakuon P" },

  // Youon (Kombinasi) - 拗音
  { kana: "きゃ", romaji: "kya", group: "Youon K" },
  { kana: "きゅ", romaji: "kyu", group: "Youon K" },
  { kana: "きょ", romaji: "kyo", group: "Youon K" },
  { kana: "しゃ", romaji: "sha", group: "Youon S" },
  { kana: "しゅ", romaji: "shu", group: "Youon S" },
  { kana: "しょ", romaji: "sho", group: "Youon S" },
  { kana: "ちゃ", romaji: "cha", group: "Youon T" },
  { kana: "ちゅ", romaji: "chu", group: "Youon T" },
  { kana: "ちょ", romaji: "cho", group: "Youon T" },
  { kana: "にゃ", romaji: "nya", group: "Youon N" },
  { kana: "にゅ", romaji: "nyu", group: "Youon N" },
  { kana: "にょ", romaji: "nyo", group: "Youon N" },
  { kana: "ひゃ", romaji: "hya", group: "Youon H" },
  { kana: "ひゅ", romaji: "hyu", group: "Youon H" },
  { kana: "ひょ", romaji: "hyo", group: "Youon H" },
  { kana: "みゃ", romaji: "mya", group: "Youon M" },
  { kana: "みゅ", romaji: "myu", group: "Youon M" },
  { kana: "みょ", romaji: "myo", group: "Youon M" },
  { kana: "りゃ", romaji: "rya", group: "Youon R" },
  { kana: "りゅ", romaji: "ryu", group: "Youon R" },
  { kana: "りょ", romaji: "ryo", group: "Youon R" },
  { kana: "ぎゃ", romaji: "gya", group: "Youon G" },
  { kana: "ぎゅ", romaji: "gyu", group: "Youon G" },
  { kana: "ぎょ", romaji: "gyo", group: "Youon G" },
  { kana: "じゃ", romaji: "ja", group: "Youon J" },
  { kana: "じゅ", romaji: "ju", group: "Youon J" },
  { kana: "じょ", romaji: "jo", group: "Youon J" },
  { kana: "びゃ", romaji: "bya", group: "Youon B" },
  { kana: "びゅ", romaji: "byu", group: "Youon B" },
  { kana: "びょ", romaji: "byo", group: "Youon B" },
  { kana: "ぴゃ", romaji: "pya", group: "Youon P" },
  { kana: "ぴゅ", romaji: "pyu", group: "Youon P" },
  { kana: "ぴょ", romaji: "pyo", group: "Youon P" },
];

// ==================== DATA KATAKANA (LENGKAP) ====================
const KATAKANA_DATA = [
  // Basic 46
  { kana: "ア", romaji: "a", group: "Basic a-i-u-e-o" },
  { kana: "イ", romaji: "i", group: "Basic a-i-u-e-o" },
  { kana: "ウ", romaji: "u", group: "Basic a-i-u-e-o" },
  { kana: "エ", romaji: "e", group: "Basic a-i-u-e-o" },
  { kana: "オ", romaji: "o", group: "Basic a-i-u-e-o" },
  { kana: "カ", romaji: "ka", group: "Basic K" },
  { kana: "キ", romaji: "ki", group: "Basic K" },
  { kana: "ク", romaji: "ku", group: "Basic K" },
  { kana: "ケ", romaji: "ke", group: "Basic K" },
  { kana: "コ", romaji: "ko", group: "Basic K" },
  { kana: "サ", romaji: "sa", group: "Basic S" },
  { kana: "シ", romaji: "shi", group: "Basic S" },
  { kana: "ス", romaji: "su", group: "Basic S" },
  { kana: "セ", romaji: "se", group: "Basic S" },
  { kana: "ソ", romaji: "so", group: "Basic S" },
  { kana: "タ", romaji: "ta", group: "Basic T" },
  { kana: "チ", romaji: "chi", group: "Basic T" },
  { kana: "ツ", romaji: "tsu", group: "Basic T" },
  { kana: "テ", romaji: "te", group: "Basic T" },
  { kana: "ト", romaji: "to", group: "Basic T" },
  { kana: "ナ", romaji: "na", group: "Basic N" },
  { kana: "ニ", romaji: "ni", group: "Basic N" },
  { kana: "ヌ", romaji: "nu", group: "Basic N" },
  { kana: "ネ", romaji: "ne", group: "Basic N" },
  { kana: "ノ", romaji: "no", group: "Basic N" },
  { kana: "ハ", romaji: "ha", group: "Basic H" },
  { kana: "ヒ", romaji: "hi", group: "Basic H" },
  { kana: "フ", romaji: "fu", group: "Basic H" },
  { kana: "ヘ", romaji: "he", group: "Basic H" },
  { kana: "ホ", romaji: "ho", group: "Basic H" },
  { kana: "マ", romaji: "ma", group: "Basic M" },
  { kana: "ミ", romaji: "mi", group: "Basic M" },
  { kana: "ム", romaji: "mu", group: "Basic M" },
  { kana: "メ", romaji: "me", group: "Basic M" },
  { kana: "モ", romaji: "mo", group: "Basic M" },
  { kana: "ヤ", romaji: "ya", group: "Basic Y" },
  { kana: "ユ", romaji: "yu", group: "Basic Y" },
  { kana: "ヨ", romaji: "yo", group: "Basic Y" },
  { kana: "ラ", romaji: "ra", group: "Basic R" },
  { kana: "リ", romaji: "ri", group: "Basic R" },
  { kana: "ル", romaji: "ru", group: "Basic R" },
  { kana: "レ", romaji: "re", group: "Basic R" },
  { kana: "ロ", romaji: "ro", group: "Basic R" },
  { kana: "ワ", romaji: "wa", group: "Basic W" },
  { kana: "ヲ", romaji: "wo", group: "Basic W" },
  { kana: "ン", romaji: "n", group: "Basic N (akhir)" },

  // Dakuon (Tenten)
  { kana: "ガ", romaji: "ga", group: "Dakuon G" },
  { kana: "ギ", romaji: "gi", group: "Dakuon G" },
  { kana: "グ", romaji: "gu", group: "Dakuon G" },
  { kana: "ゲ", romaji: "ge", group: "Dakuon G" },
  { kana: "ゴ", romaji: "go", group: "Dakuon G" },
  { kana: "ザ", romaji: "za", group: "Dakuon Z" },
  { kana: "ジ", romaji: "ji", group: "Dakuon Z" },
  { kana: "ズ", romaji: "zu", group: "Dakuon Z" },
  { kana: "ゼ", romaji: "ze", group: "Dakuon Z" },
  { kana: "ゾ", romaji: "zo", group: "Dakuon Z" },
  { kana: "ダ", romaji: "da", group: "Dakuon D" },
  { kana: "ヂ", romaji: "ji", group: "Dakuon D" },
  { kana: "ヅ", romaji: "zu", group: "Dakuon D" },
  { kana: "デ", romaji: "de", group: "Dakuon D" },
  { kana: "ド", romaji: "do", group: "Dakuon D" },
  { kana: "バ", romaji: "ba", group: "Dakuon B" },
  { kana: "ビ", romaji: "bi", group: "Dakuon B" },
  { kana: "ブ", romaji: "bu", group: "Dakuon B" },
  { kana: "ベ", romaji: "be", group: "Dakuon B" },
  { kana: "ボ", romaji: "bo", group: "Dakuon B" },

  // Handakuon (Maru)
  { kana: "パ", romaji: "pa", group: "Handakuon P" },
  { kana: "ピ", romaji: "pi", group: "Handakuon P" },
  { kana: "プ", romaji: "pu", group: "Handakuon P" },
  { kana: "ペ", romaji: "pe", group: "Handakuon P" },
  { kana: "ポ", romaji: "po", group: "Handakuon P" },

  // Youon (Kombinasi)
  { kana: "キャ", romaji: "kya", group: "Youon K" },
  { kana: "キュ", romaji: "kyu", group: "Youon K" },
  { kana: "キョ", romaji: "kyo", group: "Youon K" },
  { kana: "シャ", romaji: "sha", group: "Youon S" },
  { kana: "シュ", romaji: "shu", group: "Youon S" },
  { kana: "ショ", romaji: "sho", group: "Youon S" },
  { kana: "チャ", romaji: "cha", group: "Youon T" },
  { kana: "チュ", romaji: "chu", group: "Youon T" },
  { kana: "チョ", romaji: "cho", group: "Youon T" },
  { kana: "ニャ", romaji: "nya", group: "Youon N" },
  { kana: "ニュ", romaji: "nyu", group: "Youon N" },
  { kana: "ニョ", romaji: "nyo", group: "Youon N" },
  { kana: "ヒャ", romaji: "hya", group: "Youon H" },
  { kana: "ヒュ", romaji: "hyu", group: "Youon H" },
  { kana: "ヒョ", romaji: "hyo", group: "Youon H" },
  { kana: "ミャ", romaji: "mya", group: "Youon M" },
  { kana: "ミュ", romaji: "myu", group: "Youon M" },
  { kana: "ミョ", romaji: "myo", group: "Youon M" },
  { kana: "リャ", romaji: "rya", group: "Youon R" },
  { kana: "リュ", romaji: "ryu", group: "Youon R" },
  { kana: "リョ", romaji: "ryo", group: "Youon R" },
  { kana: "ギャ", romaji: "gya", group: "Youon G" },
  { kana: "ギュ", romaji: "gyu", group: "Youon G" },
  { kana: "ギョ", romaji: "gyo", group: "Youon G" },
  { kana: "ジャ", romaji: "ja", group: "Youon J" },
  { kana: "ジュ", romaji: "ju", group: "Youon J" },
  { kana: "ジョ", romaji: "jo", group: "Youon J" },
  { kana: "ビャ", romaji: "bya", group: "Youon B" },
  { kana: "ビュ", romaji: "byu", group: "Youon B" },
  { kana: "ビョ", romaji: "byo", group: "Youon B" },
  { kana: "ピャ", romaji: "pya", group: "Youon P" },
  { kana: "ピュ", romaji: "pyu", group: "Youon P" },
  { kana: "ピョ", romaji: "pyo", group: "Youon P" },
];

// ==================== STORAGE ====================
let progress = JSON.parse(localStorage.getItem("kana_progress")) || {
  learnedHiragana: [],
  learnedKatakana: [],
};

// ==================== UPDATE JUMLAH KARAKTER ====================
function updateTotalCounts() {
  const hiraganaTotal = HIRAGANA_DATA.length;
  const katakanaTotal = KATAKANA_DATA.length;
  const unit = getTranslation("huruf_charactersUnit");
  document.getElementById("hiragana-count").innerHTML =
    `${progress.learnedHiragana.length}/${hiraganaTotal} ${unit}`;
  document.getElementById("katakana-count").innerHTML =
    `${progress.learnedKatakana.length}/${katakanaTotal} ${unit}`;
}

// ==================== RENDER HIRAGANA ====================
function renderHiragana() {
  const search =
    document.getElementById("hiragana-search")?.value.toLowerCase() || "";
  let filtered = HIRAGANA_DATA;
  if (search) {
    filtered = HIRAGANA_DATA.filter(
      (h) => h.romaji.includes(search) || h.kana.includes(search),
    );
  }

  const groups = {};
  filtered.forEach((h) => {
    if (!groups[h.group]) groups[h.group] = [];
    groups[h.group].push(h);
  });

  const container = document.getElementById("hiragana-grid");
  if (!container) return;
  container.innerHTML = "";

  for (const [group, items] of Object.entries(groups)) {
    const groupDiv = document.createElement("div");
    groupDiv.className = "kana-group-title";
    groupDiv.textContent = group;
    container.appendChild(groupDiv);

    const gridDiv = document.createElement("div");
    gridDiv.className = "kana-grid";

    items.forEach((h) => {
      const learned = progress.learnedHiragana.includes(h.kana);
      const card = document.createElement("div");
      card.className = `kana-card ${learned ? "learned" : ""}`;
      card.onclick = () => toggleLearn("hiragana", h.kana);
      card.innerHTML = `
        <div class="kana-char">${h.kana}</div>
        <div class="kana-romaji">${h.romaji}</div>
        <button class="btn-learn-kana">${learned ? "✓" : "+"}</button>
      `;
      gridDiv.appendChild(card);
    });
    container.appendChild(gridDiv);
  }

  updateTotalCounts();
}

// ==================== RENDER KATAKANA ====================
function renderKatakana() {
  const search =
    document.getElementById("katakana-search")?.value.toLowerCase() || "";
  let filtered = KATAKANA_DATA;
  if (search) {
    filtered = KATAKANA_DATA.filter(
      (k) => k.romaji.includes(search) || k.kana.includes(search),
    );
  }

  const groups = {};
  filtered.forEach((k) => {
    if (!groups[k.group]) groups[k.group] = [];
    groups[k.group].push(k);
  });

  const container = document.getElementById("katakana-grid");
  if (!container) return;
  container.innerHTML = "";

  for (const [group, items] of Object.entries(groups)) {
    const groupDiv = document.createElement("div");
    groupDiv.className = "kana-group-title";
    groupDiv.textContent = group;
    container.appendChild(groupDiv);

    const gridDiv = document.createElement("div");
    gridDiv.className = "kana-grid";

    items.forEach((k) => {
      const learned = progress.learnedKatakana.includes(k.kana);
      const card = document.createElement("div");
      card.className = `kana-card ${learned ? "learned" : ""}`;
      card.onclick = () => toggleLearn("katakana", k.kana);
      card.innerHTML = `
        <div class="kana-char">${k.kana}</div>
        <div class="kana-romaji">${k.romaji}</div>
        <button class="btn-learn-kana">${learned ? "✓" : "+"}</button>
      `;
      gridDiv.appendChild(card);
    });
    container.appendChild(gridDiv);
  }

  updateTotalCounts();
}

// ==================== TOGGLE LEARN ====================
function toggleLearn(type, kana) {
  if (type === "hiragana") {
    const idx = progress.learnedHiragana.indexOf(kana);
    if (idx === -1) progress.learnedHiragana.push(kana);
    else progress.learnedHiragana.splice(idx, 1);
  } else {
    const idx = progress.learnedKatakana.indexOf(kana);
    if (idx === -1) progress.learnedKatakana.push(kana);
    else progress.learnedKatakana.splice(idx, 1);
  }
  localStorage.setItem("kana_progress", JSON.stringify(progress));
  renderHiragana();
  renderKatakana();
}

// ==================== TABS ====================
function initTabs() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".tab-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document
        .querySelectorAll(".tab-panel")
        .forEach((p) => p.classList.remove("active"));
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });
}

// ==================== SEARCH ====================
document
  .getElementById("hiragana-search")
  ?.addEventListener("input", renderHiragana);
document
  .getElementById("katakana-search")
  ?.addEventListener("input", renderKatakana);

// ==================== INIT ====================
function init() {
  applyTranslations();
  document.title = getTranslation("huruf_pageTitle");
  initTabs();
  renderHiragana();
  renderKatakana();
}

init();
