import { auth, getUserData } from "./firebase.config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { applyTranslations, getTranslation } from "./translations.js";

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
 * Sapaan berdasarkan jam saat ini (memakai key terjemahan dari
 * translations.js supaya ikut berubah sesuai bahasa yang dipilih user),
 * disambung nama user kalau sudah login.
 */
function getGreetingByHour(displayName) {
  const hour = new Date().getHours();
  let key;
  if (hour < 5) key = "greeting_dawn";
  else if (hour < 11) key = "greeting_morning";
  else if (hour < 15) key = "greeting_afternoon";
  else if (hour < 18) key = "greeting_evening";
  else key = "greeting_night";

  const greeting = getTranslation(key);
  return displayName ? `${greeting} ${displayName}!` : greeting;
}

/**
 * QUOTE HARIAN
 * ------------
 * Rotasi quote sederhana berdasarkan tanggal, supaya quote berganti tiap
 * hari tapi tetap sama untuk semua user pada hari yang sama. Teksnya diambil
 * dari translations.js (key daily_quote_0..daily_quote_4) supaya ikut
 * berubah sesuai bahasa yang dipilih user.
 */
const DAILY_QUOTE_KEYS = [
  "daily_quote_0",
  "daily_quote_1",
  "daily_quote_2",
  "daily_quote_3",
  "daily_quote_4",
];

function setDailyQuote() {
  const quoteEl = document.getElementById("daily-quote");
  if (!quoteEl) return;
  const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  const key = DAILY_QUOTE_KEYS[dayIndex % DAILY_QUOTE_KEYS.length];
  quoteEl.textContent = `"${getTranslation(key)}"`;
}

/**
 * STATISTIK
 * ---------
 * Diambil dari dokumen user di Firestore (field: vocabCount, kanjiCount,
 * bunpouCount, streakCount). Kalau belum login atau field belum ada,
 * tampilkan 0 — jangan biarkan halaman gagal render gara-gara data
 * statistik kosong.
 *
 * CATATAN MIGRASI: field ini sebelumnya bernama "quizCount". User lama
 * mungkin masih punya "quizCount" tersimpan di Firestore tapi belum punya
 * "bunpouCount" (karena halaman penulisnya belum di-update untuk memakai
 * nama field baru). Makanya di sini fallback ke quizCount kalau
 * bunpouCount belum ada, supaya angka lama user tidak mendadak hilang.
 * Fallback ini bisa dihapus nanti setelah semua halaman penulis statistik
 * dipastikan sudah pindah ke bunpouCount.
 */
function renderStats(stats) {
  const map = {
    "stat-vocab": stats.vocabCount ?? 0,
    "stat-kanji": stats.kanjiCount ?? 0,
    "stat-quiz": stats.bunpouCount ?? stats.quizCount ?? 0,
    "stat-streak": stats.streakCount ?? 0,
  };
  for (const [id, value] of Object.entries(map)) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }
}

async function init() {
  initCardNavigation();
  setDailyQuote();

  // Terjemahkan semua elemen [data-i18n] sesuai bahasa yang dipilih user,
  // lalu set judul tab dari key "app_title" (applyTranslations() sendiri
  // hanya mengisi document.title dari key "pageTitle", yang tidak dipakai
  // di halaman index ini).
  applyTranslations();
  document.title = getTranslation("app_title");

  const greetingEl = document.getElementById("greeting-text");

  /**
   * KENAPA authStateReady() DIPAKAI DULU
   * -------------------------------------
   * onAuthStateChanged() kadang terpanggil PERTAMA KALI dengan user = null
   * sesaat sebelum sesi login yang tersimpan selesai "dipulihkan" dari
   * penyimpanan, baru dipanggil ulang dengan data user yang benar begitu
   * proses itu selesai. Kalau kita langsung redirect ke login.html begitu
   * ada user = null (tanpa menunggu), ada risiko race condition: pengguna
   * yang sebenarnya SUDAH login bisa ke-redirect ke login.html gara-gara
   * "kejebak" di momen callback pertama itu — misalnya kalau mereka sempat
   * klik menu lain (mis. "Beranda") tepat di saat itu, navigasi ke
   * halaman lain jadi "kalah" duluan oleh redirect ke login.html ini.
   *
   * authStateReady() menunggu sampai status auth BENAR-BENAR final
   * (baik user maupun null), jadi keputusan redirect di bawah ini sudah
   * pasti akurat.
   */
  await auth.authStateReady();
  const currentUser = auth.currentUser;

  if (!currentUser) {
    // Belum login (atau sesi login sudah habis) -> arahkan ke halaman login.
    // Bahasa TIDAK direset, jadi login.html tidak akan minta pilih bahasa lagi.
    window.location.replace("login.html");
    return;
  }

  if (greetingEl) {
    greetingEl.textContent = getGreetingByHour(currentUser.displayName || null);
  }

  try {
    const userData = await getUserData(currentUser.uid);
    renderStats(userData || {});
  } catch (error) {
    console.error("Gagal memuat statistik:", error);
    renderStats({});
  }

  // Tetap pasang listener untuk perubahan auth SETELAH status awal settled —
  // ini menangani kasus user logout selagi masih membuka halaman index ini.
  onAuthStateChanged(auth, (user) => {
    if (!user) {
      window.location.replace("login.html");
    }
  });
}

document.addEventListener("DOMContentLoaded", init);
