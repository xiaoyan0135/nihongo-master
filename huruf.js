/* ========================================
   HURUF.JS - Belajar Hiragana & Katakana (Lengkap)
   ======================================== */

import { applyTranslations, getTranslation } from "./translations.js";

// ==================== DATA HIRAGANA (LENGKAP) ====================
const HIRAGANA_DATA = [
  // Basic 46
  { kana: "あ", romaji: "a", group: "basic-aiueo" },
  { kana: "い", romaji: "i", group: "basic-aiueo" },
  { kana: "う", romaji: "u", group: "basic-aiueo" },
  { kana: "え", romaji: "e", group: "basic-aiueo" },
  { kana: "お", romaji: "o", group: "basic-aiueo" },
  { kana: "か", romaji: "ka", group: "basic-K" },
  { kana: "き", romaji: "ki", group: "basic-K" },
  { kana: "く", romaji: "ku", group: "basic-K" },
  { kana: "け", romaji: "ke", group: "basic-K" },
  { kana: "こ", romaji: "ko", group: "basic-K" },
  { kana: "さ", romaji: "sa", group: "basic-S" },
  { kana: "し", romaji: "shi", group: "basic-S" },
  { kana: "す", romaji: "su", group: "basic-S" },
  { kana: "せ", romaji: "se", group: "basic-S" },
  { kana: "そ", romaji: "so", group: "basic-S" },
  { kana: "た", romaji: "ta", group: "basic-T" },
  { kana: "ち", romaji: "chi", group: "basic-T" },
  { kana: "つ", romaji: "tsu", group: "basic-T" },
  { kana: "て", romaji: "te", group: "basic-T" },
  { kana: "と", romaji: "to", group: "basic-T" },
  { kana: "な", romaji: "na", group: "basic-N" },
  { kana: "に", romaji: "ni", group: "basic-N" },
  { kana: "ぬ", romaji: "nu", group: "basic-N" },
  { kana: "ね", romaji: "ne", group: "basic-N" },
  { kana: "の", romaji: "no", group: "basic-N" },
  { kana: "は", romaji: "ha", group: "basic-H" },
  { kana: "ひ", romaji: "hi", group: "basic-H" },
  { kana: "ふ", romaji: "fu", group: "basic-H" },
  { kana: "へ", romaji: "he", group: "basic-H" },
  { kana: "ほ", romaji: "ho", group: "basic-H" },
  { kana: "ま", romaji: "ma", group: "basic-M" },
  { kana: "み", romaji: "mi", group: "basic-M" },
  { kana: "む", romaji: "mu", group: "basic-M" },
  { kana: "め", romaji: "me", group: "basic-M" },
  { kana: "も", romaji: "mo", group: "basic-M" },
  { kana: "や", romaji: "ya", group: "basic-Y" },
  { kana: "ゆ", romaji: "yu", group: "basic-Y" },
  { kana: "よ", romaji: "yo", group: "basic-Y" },
  { kana: "ら", romaji: "ra", group: "basic-R" },
  { kana: "り", romaji: "ri", group: "basic-R" },
  { kana: "る", romaji: "ru", group: "basic-R" },
  { kana: "れ", romaji: "re", group: "basic-R" },
  { kana: "ろ", romaji: "ro", group: "basic-R" },
  { kana: "わ", romaji: "wa", group: "basic-W" },
  { kana: "を", romaji: "wo", group: "basic-W" },
  { kana: "ん", romaji: "n", group: "basic-Nfinal" },

  // Dakuon (Tenten) - 濁点
  { kana: "が", romaji: "ga", group: "dakuon-G" },
  { kana: "ぎ", romaji: "gi", group: "dakuon-G" },
  { kana: "ぐ", romaji: "gu", group: "dakuon-G" },
  { kana: "げ", romaji: "ge", group: "dakuon-G" },
  { kana: "ご", romaji: "go", group: "dakuon-G" },
  { kana: "ざ", romaji: "za", group: "dakuon-Z" },
  { kana: "じ", romaji: "ji", group: "dakuon-Z" },
  { kana: "ず", romaji: "zu", group: "dakuon-Z" },
  { kana: "ぜ", romaji: "ze", group: "dakuon-Z" },
  { kana: "ぞ", romaji: "zo", group: "dakuon-Z" },
  { kana: "だ", romaji: "da", group: "dakuon-D" },
  { kana: "ぢ", romaji: "ji", group: "dakuon-D" },
  { kana: "づ", romaji: "zu", group: "dakuon-D" },
  { kana: "で", romaji: "de", group: "dakuon-D" },
  { kana: "ど", romaji: "do", group: "dakuon-D" },
  { kana: "ば", romaji: "ba", group: "dakuon-B" },
  { kana: "び", romaji: "bi", group: "dakuon-B" },
  { kana: "ぶ", romaji: "bu", group: "dakuon-B" },
  { kana: "べ", romaji: "be", group: "dakuon-B" },
  { kana: "ぼ", romaji: "bo", group: "dakuon-B" },

  // Handakuon (Maru) - 半濁点
  { kana: "ぱ", romaji: "pa", group: "handakuon-P" },
  { kana: "ぴ", romaji: "pi", group: "handakuon-P" },
  { kana: "ぷ", romaji: "pu", group: "handakuon-P" },
  { kana: "ぺ", romaji: "pe", group: "handakuon-P" },
  { kana: "ぽ", romaji: "po", group: "handakuon-P" },

  // Youon (Kombinasi) - 拗音
  { kana: "きゃ", romaji: "kya", group: "youon-K" },
  { kana: "きゅ", romaji: "kyu", group: "youon-K" },
  { kana: "きょ", romaji: "kyo", group: "youon-K" },
  { kana: "しゃ", romaji: "sha", group: "youon-S" },
  { kana: "しゅ", romaji: "shu", group: "youon-S" },
  { kana: "しょ", romaji: "sho", group: "youon-S" },
  { kana: "ちゃ", romaji: "cha", group: "youon-T" },
  { kana: "ちゅ", romaji: "chu", group: "youon-T" },
  { kana: "ちょ", romaji: "cho", group: "youon-T" },
  { kana: "にゃ", romaji: "nya", group: "youon-N" },
  { kana: "にゅ", romaji: "nyu", group: "youon-N" },
  { kana: "にょ", romaji: "nyo", group: "youon-N" },
  { kana: "ひゃ", romaji: "hya", group: "youon-H" },
  { kana: "ひゅ", romaji: "hyu", group: "youon-H" },
  { kana: "ひょ", romaji: "hyo", group: "youon-H" },
  { kana: "みゃ", romaji: "mya", group: "youon-M" },
  { kana: "みゅ", romaji: "myu", group: "youon-M" },
  { kana: "みょ", romaji: "myo", group: "youon-M" },
  { kana: "りゃ", romaji: "rya", group: "youon-R" },
  { kana: "りゅ", romaji: "ryu", group: "youon-R" },
  { kana: "りょ", romaji: "ryo", group: "youon-R" },
  { kana: "ぎゃ", romaji: "gya", group: "youon-G" },
  { kana: "ぎゅ", romaji: "gyu", group: "youon-G" },
  { kana: "ぎょ", romaji: "gyo", group: "youon-G" },
  { kana: "じゃ", romaji: "ja", group: "youon-J" },
  { kana: "じゅ", romaji: "ju", group: "youon-J" },
  { kana: "じょ", romaji: "jo", group: "youon-J" },
  { kana: "びゃ", romaji: "bya", group: "youon-B" },
  { kana: "びゅ", romaji: "byu", group: "youon-B" },
  { kana: "びょ", romaji: "byo", group: "youon-B" },
  { kana: "ぴゃ", romaji: "pya", group: "youon-P" },
  { kana: "ぴゅ", romaji: "pyu", group: "youon-P" },
  { kana: "ぴょ", romaji: "pyo", group: "youon-P" },
];

// ==================== DATA KATAKANA (LENGKAP) ====================
const KATAKANA_DATA = [
  // Basic 46
  { kana: "ア", romaji: "a", group: "basic-aiueo" },
  { kana: "イ", romaji: "i", group: "basic-aiueo" },
  { kana: "ウ", romaji: "u", group: "basic-aiueo" },
  { kana: "エ", romaji: "e", group: "basic-aiueo" },
  { kana: "オ", romaji: "o", group: "basic-aiueo" },
  { kana: "カ", romaji: "ka", group: "basic-K" },
  { kana: "キ", romaji: "ki", group: "basic-K" },
  { kana: "ク", romaji: "ku", group: "basic-K" },
  { kana: "ケ", romaji: "ke", group: "basic-K" },
  { kana: "コ", romaji: "ko", group: "basic-K" },
  { kana: "サ", romaji: "sa", group: "basic-S" },
  { kana: "シ", romaji: "shi", group: "basic-S" },
  { kana: "ス", romaji: "su", group: "basic-S" },
  { kana: "セ", romaji: "se", group: "basic-S" },
  { kana: "ソ", romaji: "so", group: "basic-S" },
  { kana: "タ", romaji: "ta", group: "basic-T" },
  { kana: "チ", romaji: "chi", group: "basic-T" },
  { kana: "ツ", romaji: "tsu", group: "basic-T" },
  { kana: "テ", romaji: "te", group: "basic-T" },
  { kana: "ト", romaji: "to", group: "basic-T" },
  { kana: "ナ", romaji: "na", group: "basic-N" },
  { kana: "ニ", romaji: "ni", group: "basic-N" },
  { kana: "ヌ", romaji: "nu", group: "basic-N" },
  { kana: "ネ", romaji: "ne", group: "basic-N" },
  { kana: "ノ", romaji: "no", group: "basic-N" },
  { kana: "ハ", romaji: "ha", group: "basic-H" },
  { kana: "ヒ", romaji: "hi", group: "basic-H" },
  { kana: "フ", romaji: "fu", group: "basic-H" },
  { kana: "ヘ", romaji: "he", group: "basic-H" },
  { kana: "ホ", romaji: "ho", group: "basic-H" },
  { kana: "マ", romaji: "ma", group: "basic-M" },
  { kana: "ミ", romaji: "mi", group: "basic-M" },
  { kana: "ム", romaji: "mu", group: "basic-M" },
  { kana: "メ", romaji: "me", group: "basic-M" },
  { kana: "モ", romaji: "mo", group: "basic-M" },
  { kana: "ヤ", romaji: "ya", group: "basic-Y" },
  { kana: "ユ", romaji: "yu", group: "basic-Y" },
  { kana: "ヨ", romaji: "yo", group: "basic-Y" },
  { kana: "ラ", romaji: "ra", group: "basic-R" },
  { kana: "リ", romaji: "ri", group: "basic-R" },
  { kana: "ル", romaji: "ru", group: "basic-R" },
  { kana: "レ", romaji: "re", group: "basic-R" },
  { kana: "ロ", romaji: "ro", group: "basic-R" },
  { kana: "ワ", romaji: "wa", group: "basic-W" },
  { kana: "ヲ", romaji: "wo", group: "basic-W" },
  { kana: "ン", romaji: "n", group: "basic-Nfinal" },

  // Dakuon (Tenten)
  { kana: "ガ", romaji: "ga", group: "dakuon-G" },
  { kana: "ギ", romaji: "gi", group: "dakuon-G" },
  { kana: "グ", romaji: "gu", group: "dakuon-G" },
  { kana: "ゲ", romaji: "ge", group: "dakuon-G" },
  { kana: "ゴ", romaji: "go", group: "dakuon-G" },
  { kana: "ザ", romaji: "za", group: "dakuon-Z" },
  { kana: "ジ", romaji: "ji", group: "dakuon-Z" },
  { kana: "ズ", romaji: "zu", group: "dakuon-Z" },
  { kana: "ゼ", romaji: "ze", group: "dakuon-Z" },
  { kana: "ゾ", romaji: "zo", group: "dakuon-Z" },
  { kana: "ダ", romaji: "da", group: "dakuon-D" },
  { kana: "ヂ", romaji: "ji", group: "dakuon-D" },
  { kana: "ヅ", romaji: "zu", group: "dakuon-D" },
  { kana: "デ", romaji: "de", group: "dakuon-D" },
  { kana: "ド", romaji: "do", group: "dakuon-D" },
  { kana: "バ", romaji: "ba", group: "dakuon-B" },
  { kana: "ビ", romaji: "bi", group: "dakuon-B" },
  { kana: "ブ", romaji: "bu", group: "dakuon-B" },
  { kana: "ベ", romaji: "be", group: "dakuon-B" },
  { kana: "ボ", romaji: "bo", group: "dakuon-B" },

  // Handakuon (Maru)
  { kana: "パ", romaji: "pa", group: "handakuon-P" },
  { kana: "ピ", romaji: "pi", group: "handakuon-P" },
  { kana: "プ", romaji: "pu", group: "handakuon-P" },
  { kana: "ペ", romaji: "pe", group: "handakuon-P" },
  { kana: "ポ", romaji: "po", group: "handakuon-P" },

  // Youon (Kombinasi)
  { kana: "キャ", romaji: "kya", group: "youon-K" },
  { kana: "キュ", romaji: "kyu", group: "youon-K" },
  { kana: "キョ", romaji: "kyo", group: "youon-K" },
  { kana: "シャ", romaji: "sha", group: "youon-S" },
  { kana: "シュ", romaji: "shu", group: "youon-S" },
  { kana: "ショ", romaji: "sho", group: "youon-S" },
  { kana: "チャ", romaji: "cha", group: "youon-T" },
  { kana: "チュ", romaji: "chu", group: "youon-T" },
  { kana: "チョ", romaji: "cho", group: "youon-T" },
  { kana: "ニャ", romaji: "nya", group: "youon-N" },
  { kana: "ニュ", romaji: "nyu", group: "youon-N" },
  { kana: "ニョ", romaji: "nyo", group: "youon-N" },
  { kana: "ヒャ", romaji: "hya", group: "youon-H" },
  { kana: "ヒュ", romaji: "hyu", group: "youon-H" },
  { kana: "ヒョ", romaji: "hyo", group: "youon-H" },
  { kana: "ミャ", romaji: "mya", group: "youon-M" },
  { kana: "ミュ", romaji: "myu", group: "youon-M" },
  { kana: "ミョ", romaji: "myo", group: "youon-M" },
  { kana: "リャ", romaji: "rya", group: "youon-R" },
  { kana: "リュ", romaji: "ryu", group: "youon-R" },
  { kana: "リョ", romaji: "ryo", group: "youon-R" },
  { kana: "ギャ", romaji: "gya", group: "youon-G" },
  { kana: "ギュ", romaji: "gyu", group: "youon-G" },
  { kana: "ギョ", romaji: "gyo", group: "youon-G" },
  { kana: "ジャ", romaji: "ja", group: "youon-J" },
  { kana: "ジュ", romaji: "ju", group: "youon-J" },
  { kana: "ジョ", romaji: "jo", group: "youon-J" },
  { kana: "ビャ", romaji: "bya", group: "youon-B" },
  { kana: "ビュ", romaji: "byu", group: "youon-B" },
  { kana: "ビョ", romaji: "byo", group: "youon-B" },
  { kana: "ピャ", romaji: "pya", group: "youon-P" },
  { kana: "ピュ", romaji: "pyu", group: "youon-P" },
  { kana: "ピョ", romaji: "pyo", group: "youon-P" },
];

// ==================== LABEL GRUP (I18N) ====================
function getGroupLabel(code) {
  const basic = getTranslation("huruf_label_basic");
  const final = getTranslation("huruf_label_final");
  const [type, letter] = code.split("-");

  if (type === "basic") {
    if (letter === "aiueo") return `${basic} a-i-u-e-o`;
    if (letter === "Nfinal") return `${basic} N ${final}`;
    return `${basic} ${letter}`;
  }
  if (type === "dakuon") return `Dakuon ${letter}`;
  if (type === "handakuon") return `Handakuon ${letter}`;
  if (type === "youon") return `Youon ${letter}`;
  return code;
}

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
    groupDiv.textContent = getGroupLabel(group);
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
    groupDiv.textContent = getGroupLabel(group);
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