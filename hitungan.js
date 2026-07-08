/* ========================================
   ANGKA.JS - Belajar Angka & Hitungan Jepang
   ======================================== */

// ==================== DATA ANGKA DASAR ====================
const BASIC_NUMBERS = [
  { number: 0, jp: "零", reading: "れい / ゼロ", kun: "zero" },
  { number: 1, jp: "一", reading: "いち", kun: "ひとつ" },
  { number: 2, jp: "二", reading: "に", kun: "ふたつ" },
  { number: 3, jp: "三", reading: "さん", kun: "みっつ" },
  { number: 4, jp: "四", reading: "し / よん", kun: "よっつ" },
  { number: 5, jp: "五", reading: "ご", kun: "いつつ" },
  { number: 6, jp: "六", reading: "ろく", kun: "むっつ" },
  { number: 7, jp: "七", reading: "しち / なな", kun: "ななつ" },
  { number: 8, jp: "八", reading: "はち", kun: "やっつ" },
  { number: 9, jp: "九", reading: "きゅう / く", kun: "ここのつ" },
  { number: 10, jp: "十", reading: "じゅう", kun: "とお" },
  { number: 11, jp: "十一", reading: "じゅういち", kun: "" },
  { number: 12, jp: "十二", reading: "じゅうに", kun: "" },
  { number: 13, jp: "十三", reading: "じゅうさん", kun: "" },
  { number: 14, jp: "十四", reading: "じゅうし / じゅうよん", kun: "" },
  { number: 15, jp: "十五", reading: "じゅうご", kun: "" },
  { number: 16, jp: "十六", reading: "じゅうろく", kun: "" },
  { number: 17, jp: "十七", reading: "じゅうしち / じゅうなな", kun: "" },
  { number: 18, jp: "十八", reading: "じゅうはち", kun: "" },
  { number: 19, jp: "十九", reading: "じゅうきゅう / じゅうく", kun: "" },
  { number: 20, jp: "二十", reading: "にじゅう", kun: "はた" },
  { number: 30, jp: "三十", reading: "さんじゅう", kun: "みそ" },
  { number: 40, jp: "四十", reading: "よんじゅう / しじゅう", kun: "よそ" },
  { number: 50, jp: "五十", reading: "ごじゅう", kun: "いそ" },
  { number: 60, jp: "六十", reading: "ろくじゅう", kun: "むそ" },
  { number: 70, jp: "七十", reading: "ななじゅう / しちじゅう", kun: "ななそ" },
  { number: 80, jp: "八十", reading: "はちじゅう", kun: "やそ" },
  { number: 90, jp: "九十", reading: "きゅうじゅう", kun: "ここのそ" },
  { number: 100, jp: "百", reading: "ひゃく", kun: "もも" },
  { number: 200, jp: "二百", reading: "にひゃく", kun: "" },
  { number: 300, jp: "三百", reading: "さんびゃく", kun: "" },
  { number: 400, jp: "四百", reading: "よんひゃく", kun: "" },
  { number: 500, jp: "五百", reading: "ごひゃく", kun: "" },
  { number: 600, jp: "六百", reading: "ろっぴゃく", kun: "" },
  { number: 700, jp: "七百", reading: "ななひゃく", kun: "" },
  { number: 800, jp: "八百", reading: "はっぴゃく", kun: "" },
  { number: 900, jp: "九百", reading: "きゅうひゃく", kun: "" },
  { number: 1000, jp: "千", reading: "せん", kun: "ち" },
  { number: 2000, jp: "二千", reading: "にせん", kun: "" },
  { number: 3000, jp: "三千", reading: "さんぜん", kun: "" },
  { number: 4000, jp: "四千", reading: "よんせん", kun: "" },
  { number: 5000, jp: "五千", reading: "ごせん", kun: "" },
  { number: 6000, jp: "六千", reading: "ろくせん", kun: "" },
  { number: 7000, jp: "七千", reading: "ななせん", kun: "" },
  { number: 8000, jp: "八千", reading: "はっせん", kun: "" },
  { number: 9000, jp: "九千", reading: "きゅうせん", kun: "" },
  { number: 10000, jp: "一万", reading: "いちまん", kun: "" },
];

// ==================== DATA SATUAN HITUNG ====================
const COUNTERS = [
  {
    name: "Umum (benda)",
    jp: "〜つ",
    reading: "つ",
    description: "Hitungan umum untuk benda",
    example: "一つ(ひとつ) - satu buah",
  },
  {
    name: "Orang",
    jp: "〜人",
    reading: "にん",
    description: "Hitungan untuk orang",
    example: "一人(ひとり) - satu orang",
  },
  {
    name: "Hewan kecil",
    jp: "〜匹",
    reading: "ひき",
    description: "Ikan, kucing, anjing",
    example: "一匹(いっぴき) - satu ekor",
  },
  {
    name: "Hewan besar",
    jp: "〜頭",
    reading: "とう",
    description: "Sapi, kuda, gajah",
    example: "一頭(いっとう) - satu ekor",
  },
  {
    name: "Burung",
    jp: "〜羽",
    reading: "わ",
    description: "Burung, kelinci",
    example: "一羽(いちわ) - satu ekor",
  },
  {
    name: "Mesin",
    jp: "〜台",
    reading: "だい",
    description: "Mobil, TV, komputer",
    example: "一台(いちだい) - satu unit",
  },
  {
    name: "Buku",
    jp: "〜冊",
    reading: "さつ",
    description: "Buku, majalah",
    example: "一冊(いっさつ) - satu buku",
  },
  {
    name: "Lembar",
    jp: "〜枚",
    reading: "まい",
    description: "Kertas, tiket, piring",
    example: "一枚(いちまい) - satu lembar",
  },
  {
    name: "Gelas",
    jp: "〜杯",
    reading: "はい",
    description: "Minuman dalam gelas",
    example: "一杯(いっぱい) - satu gelas",
  },
  {
    name: "Tahun",
    jp: "〜年",
    reading: "ねん",
    description: "Hitungan tahun",
    example: "一年(いちねん) - satu tahun",
  },
  {
    name: "Bulan",
    jp: "〜ヶ月",
    reading: "かげつ",
    description: "Hitungan bulan",
    example: "一ヶ月(いっかげつ) - satu bulan",
  },
  {
    name: "Minggu",
    jp: "〜週間",
    reading: "しゅうかん",
    description: "Hitungan minggu",
    example: "一週間(いっしゅうかん) - satu minggu",
  },
  {
    name: "Hari",
    jp: "〜日",
    reading: "にち",
    description: "Hitungan hari",
    example: "一日(いちにち) - satu hari",
  },
  {
    name: "Jam",
    jp: "〜時間",
    reading: "じかん",
    description: "Hitungan jam",
    example: "一時間(いちじかん) - satu jam",
  },
  {
    name: "Menit",
    jp: "〜分",
    reading: "ふん",
    description: "Hitungan menit",
    example: "一分(いっぷん) - satu menit",
  },
  {
    name: "Detik",
    jp: "〜秒",
    reading: "びょう",
    description: "Hitungan detik",
    example: "一秒(いちびょう) - satu detik",
  },
  {
    name: "Lantai",
    jp: "〜階",
    reading: "かい",
    description: "Lantai gedung",
    example: "一階(いっかい) - lantai 1",
  },
  {
    name: "Usia",
    jp: "〜歳",
    reading: "さい",
    description: "Hitungan umur",
    example: "一歳(いっさい) - satu tahun",
  },
  {
    name: "Pasangan",
    jp: "〜組",
    reading: "くみ",
    description: "Pasangan, set",
    example: "一组(ひとくみ) - satu pasang",
  },
  {
    name: "Potongan",
    jp: "〜切れ",
    reading: "きれ",
    description: "Irisan, potongan",
    example: "一切れ(ひときれ) - satu potong",
  },
];

// ==================== DATA WAKTU & TANGGAL ====================
const TIME_DATA = [
  { name: "Jam 1", jp: "一時", reading: "いちじ", category: "jam" },
  { name: "Jam 2", jp: "二時", reading: "にじ", category: "jam" },
  { name: "Jam 3", jp: "三時", reading: "さんじ", category: "jam" },
  { name: "Jam 4", jp: "四時", reading: "よじ", category: "jam" },
  { name: "Jam 5", jp: "五時", reading: "ごじ", category: "jam" },
  { name: "Jam 6", jp: "六時", reading: "ろくじ", category: "jam" },
  { name: "Jam 7", jp: "七時", reading: "しちじ", category: "jam" },
  { name: "Jam 8", jp: "八時", reading: "はちじ", category: "jam" },
  { name: "Jam 9", jp: "九時", reading: "くじ", category: "jam" },
  { name: "Jam 10", jp: "十時", reading: "じゅうじ", category: "jam" },
  { name: "Jam 11", jp: "十一時", reading: "じゅういちじ", category: "jam" },
  { name: "Jam 12", jp: "十二時", reading: "じゅうにじ", category: "jam" },
  { name: "1 menit", jp: "一分", reading: "いっぷん", category: "menit" },
  { name: "2 menit", jp: "二分", reading: "にふん", category: "menit" },
  { name: "3 menit", jp: "三分", reading: "さんぷん", category: "menit" },
  { name: "4 menit", jp: "四分", reading: "よんぷん", category: "menit" },
  { name: "5 menit", jp: "五分", reading: "ごふん", category: "menit" },
  { name: "6 menit", jp: "六分", reading: "ろっぷん", category: "menit" },
  { name: "7 menit", jp: "七分", reading: "ななふん", category: "menit" },
  { name: "8 menit", jp: "八分", reading: "はっぷん", category: "menit" },
  { name: "9 menit", jp: "九分", reading: "きゅうふん", category: "menit" },
  { name: "10 menit", jp: "十分", reading: "じゅっぷん", category: "menit" },
  { name: "Hari 1", jp: "一日", reading: "ついたち", category: "tanggal" },
  { name: "Hari 2", jp: "二日", reading: "ふつか", category: "tanggal" },
  { name: "Hari 3", jp: "三日", reading: "みっか", category: "tanggal" },
  { name: "Hari 4", jp: "四日", reading: "よっか", category: "tanggal" },
  { name: "Hari 5", jp: "五日", reading: "いつか", category: "tanggal" },
  { name: "Hari 6", jp: "六日", reading: "むいか", category: "tanggal" },
  { name: "Hari 7", jp: "七日", reading: "なのか", category: "tanggal" },
  { name: "Hari 8", jp: "八日", reading: "ようか", category: "tanggal" },
  { name: "Hari 9", jp: "九日", reading: "ここのか", category: "tanggal" },
  { name: "Hari 10", jp: "十日", reading: "とおか", category: "tanggal" },
  { name: "Senin", jp: "月曜日", reading: "げつようび", category: "hari" },
  { name: "Selasa", jp: "火曜日", reading: "かようび", category: "hari" },
  { name: "Rabu", jp: "水曜日", reading: "すいようび", category: "hari" },
  { name: "Kamis", jp: "木曜日", reading: "もくようび", category: "hari" },
  { name: "Jumat", jp: "金曜日", reading: "きんようび", category: "hari" },
  { name: "Sabtu", jp: "土曜日", reading: "どようび", category: "hari" },
  { name: "Minggu", jp: "日曜日", reading: "にちようび", category: "hari" },
];

// ==================== STORAGE ====================
let progress = JSON.parse(localStorage.getItem("angka_progress")) || {
  learnedBasic: [],
  learnedCounter: [],
  learnedTime: [],
};

// ==================== RENDER ANGKA DASAR ====================
function renderBasic() {
  const search =
    document.getElementById("basic-search")?.value.toLowerCase() || "";
  let filtered = BASIC_NUMBERS;
  if (search) {
    filtered = BASIC_NUMBERS.filter(
      (b) =>
        b.number.toString().includes(search) ||
        b.reading.includes(search) ||
        b.jp.includes(search),
    );
  }

  const container = document.getElementById("basic-grid");
  if (!container) return;
  container.innerHTML = "";

  filtered.forEach((b) => {
    const learned = progress.learnedBasic.includes(b.number.toString());
    const card = document.createElement("div");
    card.className = `number-card ${learned ? "learned" : ""}`;
    card.onclick = () => toggleLearn("basic", b.number.toString());
    card.innerHTML = `
      <div class="number-value">${b.number}</div>
      <div class="number-jp">${b.jp}</div>
      <div class="number-reading">${b.reading}</div>
      <div class="number-kun" style="font-size:0.65rem;color:#888;margin-top:0.2rem;">${b.kun ? `Kun: ${b.kun}` : ""}</div>
      <button class="btn-learn">${learned ? "✓" : "+"}</button>
    `;
    container.appendChild(card);
  });

  document.getElementById("basic-count").innerHTML =
    `${progress.learnedBasic.length}/${BASIC_NUMBERS.length} dipelajari`;
}

// ==================== RENDER SATUAN HITUNG ====================
function renderCounter() {
  const search =
    document.getElementById("counter-search")?.value.toLowerCase() || "";
  let filtered = COUNTERS;
  if (search) {
    filtered = COUNTERS.filter(
      (c) =>
        c.name.toLowerCase().includes(search) ||
        c.jp.includes(search) ||
        c.reading.includes(search),
    );
  }

  const container = document.getElementById("counter-list");
  if (!container) return;
  container.innerHTML = "";

  filtered.forEach((c) => {
    const learned = progress.learnedCounter.includes(c.name);
    const card = document.createElement("div");
    card.className = `counter-card ${learned ? "learned" : ""}`;
    card.onclick = () => toggleLearn("counter", c.name);
    card.innerHTML = `
      <div class="counter-name">${c.name}</div>
      <div class="counter-jp">${c.jp} (${c.reading})</div>
      <div class="counter-desc">${c.description}</div>
      <div class="counter-example">Contoh: ${c.example}</div>
      <button class="btn-learn">${learned ? "✓" : "+"}</button>
    `;
    container.appendChild(card);
  });

  document.getElementById("counter-count").innerHTML =
    `${progress.learnedCounter.length}/${COUNTERS.length} dipelajari`;
}

// ==================== RENDER WAKTU & TANGGAL ====================
function renderTime() {
  const search =
    document.getElementById("time-search")?.value.toLowerCase() || "";
  let filtered = TIME_DATA;
  if (search) {
    filtered = TIME_DATA.filter(
      (t) =>
        t.name.toLowerCase().includes(search) ||
        t.reading.includes(search) ||
        t.jp.includes(search),
    );
  }

  const container = document.getElementById("time-grid");
  if (!container) return;
  container.innerHTML = "";

  filtered.forEach((t) => {
    const id = `${t.name}_${t.category}`;
    const learned = progress.learnedTime.includes(id);
    const card = document.createElement("div");
    card.className = `time-card ${learned ? "learned" : ""}`;
    card.onclick = () => toggleLearn("time", id);
    card.innerHTML = `
      <div class="number-value">${t.name}</div>
      <div class="number-jp">${t.jp}</div>
      <div class="number-reading">${t.reading}</div>
      <button class="btn-learn">${learned ? "✓" : "+"}</button>
    `;
    container.appendChild(card);
  });

  document.getElementById("time-count").innerHTML =
    `${progress.learnedTime.length}/${TIME_DATA.length} dipelajari`;
}

// ==================== TOGGLE LEARN ====================
function toggleLearn(type, id) {
  if (type === "basic") {
    const idx = progress.learnedBasic.indexOf(id);
    if (idx === -1) progress.learnedBasic.push(id);
    else progress.learnedBasic.splice(idx, 1);
  } else if (type === "counter") {
    const idx = progress.learnedCounter.indexOf(id);
    if (idx === -1) progress.learnedCounter.push(id);
    else progress.learnedCounter.splice(idx, 1);
  } else if (type === "time") {
    const idx = progress.learnedTime.indexOf(id);
    if (idx === -1) progress.learnedTime.push(id);
    else progress.learnedTime.splice(idx, 1);
  }
  localStorage.setItem("angka_progress", JSON.stringify(progress));
  renderBasic();
  renderCounter();
  renderTime();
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
document.getElementById("basic-search")?.addEventListener("input", renderBasic);
document
  .getElementById("counter-search")
  ?.addEventListener("input", renderCounter);
document.getElementById("time-search")?.addEventListener("input", renderTime);

// ==================== INIT ====================
function init() {
  initTabs();
  renderBasic();
  renderCounter();
  renderTime();
}

init();
