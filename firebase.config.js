import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAAddFJYOuX6GVdhxVtzEG7G-zZS2gekQk",
  authDomain: "nihongo-master-91287.firebaseapp.com",
  projectId: "nihongo-master-91287",
  storageBucket: "nihongo-master-91287.firebasestorage.app",
  messagingSenderId: "499389823189",
  appId: "1:499389823189:web:8ce7af1557156c8cbd8a5c",
  measurementId: "G-JPKS0J6PZR",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export async function getUserData(userId) {
  try {
    const userRef = doc(db, "users", userId);
    const userSnap = await getDoc(userRef);
    return userSnap.exists() ? userSnap.data() : null;
  } catch (error) {
    console.error("Error getting user data:", error);
    return null;
  }
}

/**
 * CATATAN: sejak Firestore Rules mengunci field isPremium / premiumExpiry /
 * googlePlayPurchaseToken / googlePlayProductId / googlePlayBasePlanId /
 * googlePlaySubscriptionState, fungsi ini TIDAK BISA dipakai untuk mengubah
 * field-field itu dari client — write akan ditolak oleh Firestore Rules
 * (lihat firestore.rules). Gunakan ini hanya untuk data non-premium (nama,
 * preferensi, progress belajar, dll).
 */
export async function updateUserData(userId, data) {
  try {
    const userRef = doc(db, "users", userId);
    await setDoc(userRef, data, { merge: true });
    return true;
  } catch (error) {
    console.error("Error updating user data:", error);
    return false;
  }
}

/**
 * STATISTIK BELAJAR (vocabCount / kanjiCount / bunpouCount di homepage)
 * ---------------------------------------------------------
 * Progress "sudah dipelajari" untuk kosakata, kanji, & pola tata bahasa
 * disimpan per-level di localStorage (key: n1_progress .. n5_progress)
 * oleh n1.js - n5.js. Fungsi ini menjumlahkan learnedVocab.length +
 * learnedKanji.length + learnedGrammar.length dari SEMUA level (N5-N1),
 * lalu menyimpan TOTAL-nya (bukan increment) ke Firestore sebagai
 * vocabCount, kanjiCount, & bunpouCount pada dokumen users/{uid}.
 *
 * Dipanggil setiap kali user menandai/membatalkan tanda pada kosakata atau
 * kanji di halaman n1.html - n5.html (lihat toggleLearn() di masing-masing
 * file), supaya statistik di homepage (index.js -> renderStats()) selalu
 * akurat secara real-time.
 *
 * Pakai TOTAL (bukan increment) supaya self-correcting: kalau localStorage
 * dan Firestore sempat tidak sinkron karena sebab apapun, toggle berikutnya
 * otomatis meluruskan angkanya, bukan makin melenceng.
 *
 * Kalau user belum login, fungsi ini diam-diam tidak melakukan apapun
 * (tidak ada dokumen user untuk disimpan progress-nya).
 */
export async function syncProgressStats() {
  // PENTING: tunggu status auth benar-benar final dulu (sama seperti pola
  // di index.js). Tanpa ini, auth.currentUser bisa masih null sesaat
  // karena sesi login belum selesai dipulihkan dari penyimpanan lokal —
  // terutama kalau ini adalah pertama kalinya firebase.config.js dimuat
  // di halaman tersebut (mis. user langsung klik "Tandai" di n1.html
  // tanpa firebase.config.js sempat "dipanaskan" duluan oleh script lain).
  await auth.authStateReady();
  const user = auth.currentUser;
  if (!user) return;

  let vocabCount = 0;
  let kanjiCount = 0;
  let bunpouCount = 0;

  for (const level of ["n1", "n2", "n3", "n4", "n5"]) {
    try {
      const raw = JSON.parse(localStorage.getItem(`${level}_progress`));
      if (raw) {
        if (Array.isArray(raw.learnedVocab)) vocabCount += raw.learnedVocab.length;
        if (Array.isArray(raw.learnedKanji)) kanjiCount += raw.learnedKanji.length;
        if (Array.isArray(raw.learnedGrammar)) bunpouCount += raw.learnedGrammar.length;
      }
    } catch (e) {
      console.error(`Gagal membaca ${level}_progress saat sync statistik:`, e);
    }
  }

  try {
    const userRef = doc(db, "users", user.uid);
    await setDoc(userRef, { vocabCount, kanjiCount, bunpouCount }, { merge: true });
  } catch (error) {
    console.error("Error syncing progress stats ke Firestore:", error);
  }
}
