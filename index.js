import { auth, getUserData } from "./firebase.config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

/**
 * NAVIGASI MENU
 * -------------
 * Setiap .card sudah punya <a href="..."> di dalamnya, jadi klik pada teks
 * link akan selalu jalan meski JS gagal load. Tapi supaya seluruh area kartu
 * (ikon, deskripsi, dll) juga bisa diklik — bukan cuma teksnya — kita pakai
 * atribut data-href untuk navigasi dari mana pun di dalam kartu diklik.
 */
function initCardNavigation() {
  document.querySelectorAll(".card[data-href]").forEach((card) => {
    card.style.cursor = "pointer";
    card.addEventListener("click", (event) => {
      // Kalau yang diklik memang elemen <a> di dalam kartu, biarkan browser
      // menangani navigasi secara normal (hindari redirect dobel).
      if (event.target.closest("a")) return;
      window.location.href = card.dataset.href;
    });
  });
}

/**
 * SAPAAN
 * ------
 * Sapaan berdasarkan jam saat ini, disambung nama user kalau sudah login.
 */
function getGreetingByHour(displayName) {
  const hour = new Date().getHours();
  let greeting;
  if (hour < 10) greeting = "Ohayou";
  else if (hour < 15) greeting = "Konnichiwa";
  else if (hour < 18) greeting = "Konbanwa";
  else greeting = "Oyasumi";

  return displayName ? `${greeting}, ${displayName}! 👋` : `${greeting}! 👋`;
}

/**
 * QUOTE HARIAN
 * ------------
 * Rotasi quote sederhana berdasarkan tanggal, supaya quote berganti tiap
 * hari tapi tetap sama untuk semua user pada hari yang sama.
 */
const DAILY_QUOTES = [
  "Belajar bahasa Jepang adalah perjalanan, bukan tujuan.",
  "「千里の道も一歩から」— Perjalanan seribu li dimulai dari satu langkah.",
  "Konsisten sedikit tiap hari lebih baik daripada banyak sekali lalu berhenti.",
  "Setiap kanji yang kamu hafal hari ini adalah investasi untuk JLPT nanti.",
  "「継続は力なり」— Ketekunan adalah kekuatan.",
];

function setDailyQuote() {
  const quoteEl = document.getElementById("daily-quote");
  if (!quoteEl) return;
  const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  const quote = DAILY_QUOTES[dayIndex % DAILY_QUOTES.length];
  quoteEl.textContent = `"${quote}"`;
}

/**
 * STATISTIK
 * ---------
 * Diambil dari dokumen user di Firestore (field: vocabCount, kanjiCount,
 * quizCount, streakCount). Kalau belum login atau field belum ada, tampilkan
 * 0 — jangan biarkan halaman gagal render gara-gara data statistik kosong.
 */
function renderStats(stats) {
  const map = {
    "stat-vocab": stats.vocabCount ?? 0,
    "stat-kanji": stats.kanjiCount ?? 0,
    "stat-quiz": stats.quizCount ?? 0,
    "stat-streak": stats.streakCount ?? 0,
  };
  for (const [id, value] of Object.entries(map)) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }
}

function init() {
  initCardNavigation();
  setDailyQuote();

  const greetingEl = document.getElementById("greeting-text");

  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      if (greetingEl) greetingEl.textContent = getGreetingByHour(null);
      renderStats({});
      return;
    }

    if (greetingEl) {
      greetingEl.textContent = getGreetingByHour(user.displayName || null);
    }

    try {
      const userData = await getUserData(user.uid);
      renderStats(userData || {});
    } catch (error) {
      console.error("Gagal memuat statistik:", error);
      renderStats({});
    }
  });
}

document.addEventListener("DOMContentLoaded", init);
