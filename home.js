// ========================================
// HOME-SCRIPT.JS - Fungsi untuk halaman Home
// ========================================

// Import sistem terjemahan
import {
  getTranslation,
  applyTranslations,
  getCurrentLang,
} from "./translations.js";

// Data tips harian - menggunakan kunci terjemahan
const dailyTipKeys = [
  "tip_0",
  "tip_1",
  "tip_2",
  "tip_3",
  "tip_4",
  "tip_5",
  "tip_6",
  "tip_7",
  "tip_8",
  "tip_9",
];

// Fungsi untuk memuat statistik dari localStorage
function loadStats() {
  let totalStudied = 0;
  let totalQuiz = 0;
  let bestScore = "--";
  let bestScoreValue = 0;

  // Daftar level yang akan dicek
  const levels = [
    { key: "n5_progress", name: "N5" },
    { key: "n4_progress", name: "N4" },
    { key: "n3_progress", name: "N3" },
    { key: "n2_progress", name: "N2" },
    { key: "n1_progress", name: "N1" },
  ];

  levels.forEach((level) => {
    const progressData = localStorage.getItem(level.key);
    if (progressData) {
      try {
        const data = JSON.parse(progressData);
        totalStudied += (data.learnedVocab || []).length;
        totalQuiz += data.quizDone || 0;

        if (data.lastScore && data.lastScore !== "--") {
          const scoreNum = parseInt(data.lastScore);
          if (!isNaN(scoreNum) && scoreNum > bestScoreValue) {
            bestScoreValue = scoreNum;
            bestScore = data.lastScore;
          }
        }
      } catch (e) {
        console.error("Error parsing " + level.key, e);
      }
    }
  });

  // Update DOM
  const totalStudiedEl = document.getElementById("total-studied");
  const quizDoneEl = document.getElementById("quiz-done");
  const bestScoreEl = document.getElementById("best-score");

  if (totalStudiedEl) totalStudiedEl.textContent = totalStudied;
  if (quizDoneEl) quizDoneEl.textContent = totalQuiz;
  if (bestScoreEl) bestScoreEl.textContent = bestScore;
}

// Fungsi untuk menampilkan tips harian dengan terjemahan
function showDailyTip() {
  const tipElement = document.getElementById("daily-tip");
  if (tipElement) {
    const randomIndex = Math.floor(Math.random() * dailyTipKeys.length);
    const tipKey = dailyTipKeys[randomIndex];
    // Gunakan sistem terjemahan
    const tipText = getTranslation(tipKey);
    tipElement.textContent = tipText;
  }
}

// Fungsi untuk navigasi menu (dengan efek klik)
function initMenuNavigation() {
  const menuItems = document.querySelectorAll(".menu-item");

  menuItems.forEach((item) => {
    // Tambahkan efek ripple saat diklik
    item.addEventListener("click", function (e) {
      // Cegah jika yang diklik adalah link (biarkan link berfungsi normal)
      if (e.target.tagName === "A") return;

      // Ambil link dari dalam menu-item
      const link = this.querySelector("a");
      if (link && link.href) {
        // Tambah efek visual sebelum pindah
        this.style.transform = "scale(0.98)";
        setTimeout(() => {
          window.location.href = link.href;
        }, 100);
      }
    });

    // Tambah efek hover tambahan
    item.addEventListener("mouseenter", function () {
      const icon = this.querySelector(".icon");
      if (icon) {
        icon.style.transform = "scale(1.1)";
      }
    });

    item.addEventListener("mouseleave", function () {
      const icon = this.querySelector(".icon");
      if (icon) {
        icon.style.transform = "scale(1)";
      }
    });
  });
}

// Fungsi untuk animasi angka statistik (count up)
function animateStats() {
  const statNumbers = document.querySelectorAll(".stat-number");

  statNumbers.forEach((el) => {
    const target = parseInt(el.textContent);
    if (isNaN(target)) return;

    let current = 0;
    const increment = Math.ceil(target / 30);
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = current;
      }
    }, 30);
  });
}

// Fungsi untuk menyimpan progres pengguna (misal: terakhir login)
function saveLastVisit() {
  const today = new Date().toISOString().split("T")[0];
  localStorage.setItem("last_visit", today);
}

// Fungsi untuk menampilkan pesan selamat datang berdasarkan waktu (dengan terjemahan)
function showGreeting() {
  const hour = new Date().getHours();
  let greetingKey = "";

  if (hour < 4) greetingKey = "greeting_dawn";
  else if (hour < 12) greetingKey = "greeting_morning";
  else if (hour < 15) greetingKey = "greeting_afternoon";
  else if (hour < 19) greetingKey = "greeting_evening";
  else greetingKey = "greeting_night";

  const greeting = getTranslation(greetingKey);

  // Cek apakah sudah pernah berkunjung hari ini
  const lastVisit = localStorage.getItem("last_visit");
  const today = new Date().toISOString().split("T")[0];

  if (lastVisit !== today) {
    console.log(`${greeting} Selamat belajar bahasa Jepang!`);
  }
}

// Fungsi untuk memperbarui judul halaman dengan terjemahan
function updatePageTitle() {
  const titleEl = document.querySelector('title[data-i18n="app_title"]');
  if (titleEl) {
    const titleText = getTranslation("app_title");
    document.title = titleText;
  }
}

// Fungsi untuk mengupdate elemen dengan data-i18n secara manual (sebagai fallback)
function updateI18nElements() {
  // Ini akan dipanggil setelah applyTranslations dari translations.js
  // Tapi kita juga bisa melakukan override untuk elemen tertentu jika perlu
  const elements = document.querySelectorAll("[data-i18n]");
  elements.forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const translation = getTranslation(key);
    if (translation && translation !== key) {
      // Hanya update jika terjemahan berbeda dengan key
      el.textContent = translation;
    }
  });
}

// Fungsi untuk update statistik label dengan terjemahan
function updateStatLabels() {
  const statLabels = document.querySelectorAll(".stat-label");
  const labelKeys = ["stat_vocab_learned", "stat_quiz_done", "stat_best_score"];

  statLabels.forEach((el, index) => {
    if (index < labelKeys.length) {
      const translation = getTranslation(labelKeys[index]);
      if (translation) {
        el.textContent = translation;
      }
    }
  });
}

// Fungsi untuk update hero section
function updateHeroSection() {
  const heroTitle = document.querySelector(".hero-section h2");
  const heroSubtitle = document.querySelector(".hero-section p");
  const heroJpText = document.querySelector(".hero-section .jp-text");

  if (heroTitle) {
    const translation = getTranslation("hero_title");
    if (translation) heroTitle.textContent = translation;
  }

  if (heroSubtitle) {
    const translation = getTranslation("hero_subtitle");
    if (translation) heroSubtitle.textContent = translation;
  }

  if (heroJpText) {
    const translation = getTranslation("hero_jp_text");
    if (translation) heroJpText.textContent = translation;
  }
}

// Fungsi untuk update header
function updateHeader() {
  const backBtn = document.querySelector(".back-btn");

  if (backBtn) {
    const translation = getTranslation("back");
    if (translation) backBtn.textContent = translation;
  }
}

// Fungsi untuk update daily tip prefix
function updateDailyTipPrefix() {
  const prefixEl = document.querySelector(".daily-tip-text span:first-child");
  if (prefixEl) {
    const translation = getTranslation("daily_tip_prefix");
    if (translation) prefixEl.textContent = translation;
  }
}

// Fungsi untuk update footer
function updateFooter() {
  const footerEl = document.querySelector("footer p");
  if (footerEl) {
    const translation = getTranslation("footer_copyright");
    if (translation) footerEl.textContent = translation;
  }
}

// Fungsi untuk update semua elemen yang diterjemahkan
function updateAllTranslations() {
  // Terapkan terjemahan dari translations.js
  applyTranslations();

  // Update tambahan untuk elemen yang mungkin tidak tertutup oleh applyTranslations
  updateHeader();
  updateHeroSection();
  updateStatLabels();
  updateDailyTipPrefix();
  updateFooter();
  updatePageTitle();

  // Update badge menu items
  updateMenuBadges();
}

// Fungsi untuk update badge pada menu
function updateMenuBadges() {
  const menuItems = document.querySelectorAll(".menu-item");
  const badgeMap = {
    ".menu-item.special .badge": "menu_huruf_badge",
    ".menu-item.n5 .badge": "menu_n5_badge",
    ".menu-item.n4 .badge": "menu_n4_badge",
    ".menu-item.n3 .badge": "menu_n3_badge",
    '.menu-item[data-href="n2.html"] .badge': "menu_n2_badge",
    '.menu-item[data-href="n1.html"] .badge': "menu_n1_badge",
    '.menu-item[data-href="kanji.html"] .badge': "menu_kanji_badge",
    '.menu-item[data-href="hitungan.html"] .badge': "menu_angka_badge",
  };

  Object.keys(badgeMap).forEach((selector) => {
    const el = document.querySelector(selector);
    if (el) {
      const key = badgeMap[selector];
      const translation = getTranslation(key);
      if (translation) {
        el.textContent = translation;
      }
    }
  });
}

// Fungsi untuk update menu link text
function updateMenuLinks() {
  const menuLinks = document.querySelectorAll(".menu-item a");
  const linkMap = {
    ".menu-item.special a": "menu_huruf",
    ".menu-item.n5 a": "jlpt_n5",
    ".menu-item.n4 a": "jlpt_n4",
    ".menu-item.n3 a": "jlpt_n3",
    '.menu-item[data-href="n2.html"] a': "jlpt_n2",
    '.menu-item[data-href="n1.html"] a': "jlpt_n1",
    '.menu-item[data-href="kanji.html"] a': "kanji",
    '.menu-item[data-href="hitungan.html"] a': "menu_angka",
  };

  Object.keys(linkMap).forEach((selector) => {
    const el = document.querySelector(selector);
    if (el) {
      const key = linkMap[selector];
      const translation = getTranslation(key);
      if (translation) {
        el.textContent = translation;
      }
    }
  });
}

// Fungsi untuk listen perubahan bahasa
function setupLanguageChangeListener() {
  // Dengarkan perubahan bahasa dari halaman lain (misal dari settings)
  window.addEventListener("storage", function (e) {
    if (e.key === "app_lang" && e.newValue !== e.oldValue) {
      // Bahasa berubah, refresh halaman
      location.reload();
    }
  });

  // Cek setiap 2 detik apakah bahasa berubah (fallback)
  let currentLang = getCurrentLang();
  setInterval(() => {
    const newLang = getCurrentLang();
    if (newLang !== currentLang) {
      currentLang = newLang;
      // Update konten tanpa reload
      updateAllTranslations();
      // Tampilkan tips baru
      showDailyTip();
    }
  }, 2000);
}

// Fungsi untuk refresh semua konten saat halaman dimuat
function refreshAllContent() {
  // Terapkan semua terjemahan
  updateAllTranslations();

  // Tampilkan tips harian
  showDailyTip();

  // Muat statistik
  loadStats();

  // Inisialisasi navigasi menu
  initMenuNavigation();

  // Simpan kunjungan terakhir
  saveLastVisit();

  // Tampilkan greeting
  showGreeting();

  // Animasi statistik setelah data dimuat
  setTimeout(() => {
    animateStats();
  }, 500);

  // Update menu links
  updateMenuLinks();
}

// Jalankan semua fungsi saat halaman dimuat
document.addEventListener("DOMContentLoaded", function () {
  // Setup listener perubahan bahasa
  setupLanguageChangeListener();

  // Refresh semua konten
  refreshAllContent();
});

// Ekspor fungsi untuk digunakan di halaman lain jika diperlukan
export { refreshAllContent, updateAllTranslations, showDailyTip, loadStats };
