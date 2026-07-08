import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  collection,
  query,
  orderBy,
  getDocs,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import {
  getFunctions,
  httpsCallable,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-functions.js";

const firebaseConfig = {
  apiKey: "AIzaSyAgkgdwCFnHHoJ3ypNtohpUotdePilGsaY",
  authDomain: "nihongo-master-1370.firebaseapp.com",
  projectId: "nihongo-master-1370",
  storageBucket: "nihongo-master-1370.firebasestorage.app",
  messagingSenderId: "145614322205",
  appId: "1:145614322205:web:b96653b9cc91bd01cc64f4",
  measurementId: "G-SG59L6BTJY",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app);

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
 * stripeCustomerId / stripeSubscriptionId, fungsi ini TIDAK BISA dipakai
 * untuk mengubah field-field itu dari client — write akan ditolak oleh
 * Firestore Rules (lihat firestore.rules). Gunakan ini hanya untuk data
 * non-premium (nama, preferensi, progress belajar, dll).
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
 * Memanggil Cloud Function createStripeCheckoutSession.
 * Mengembalikan URL Stripe Checkout untuk di-redirect, atau melempar error
 * (mis. kalau user belum login) yang harus ditangani pemanggil.
 */
export async function createCheckoutSession() {
  const callable = httpsCallable(functions, "createStripeCheckoutSession");
  const result = await callable();
  return result.data.url;
}

/**
 * Memanggil Cloud Function checkPremiumStatus. Ini menggantikan pembacaan
 * langsung + auto-downgrade dari client di premium-guard.js lama, supaya
 * write "isPremium: false" saat expired juga dilakukan server-side.
 */
export async function checkPremiumStatus() {
  const callable = httpsCallable(functions, "checkPremiumStatus");
  const result = await callable();
  return result.data; // { isPremium, premiumExpiry }
}

/**
 * Mengambil riwayat pembayaran user dari Firestore
 * (users/{uid}/payments), diurutkan dari yang terbaru.
 * Data ini ditulis oleh Cloud Function stripeWebhook, bukan dari client,
 * jadi aman dibaca langsung tanpa lewat callable.
 */
export async function getPaymentHistory(userId) {
  try {
    const paymentsRef = collection(db, "users", userId, "payments");
    const q = query(paymentsRef, orderBy("paidAt", "desc"));
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
  } catch (error) {
    console.error("Error getting payment history:", error);
    return [];
  }
}

/**
 * Memanggil Cloud Function createBillingPortalSession, untuk fitur
 * "Kelola Langganan" (batalkan, update kartu, lihat invoice resmi Stripe).
 */
export async function openBillingPortal() {
  const callable = httpsCallable(functions, "createBillingPortalSession");
  const result = await callable();
  return result.data.url;
}
