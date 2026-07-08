import { auth, checkPremiumStatus } from "./firebase.config.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

/**
 * CATATAN PENTING:
 * Guard ini hanya melindungi UI (redirect kalau bukan premium). Kalau
 * konten premium (materi, kanji, audio, dll) ditaruh langsung di HTML
 * halaman ini, konten itu SUDAH terkirim ke browser sebelum redirect
 * sempat terjadi — bisa dibaca lewat View Source / DevTools / mematikan
 * JS. Untuk halaman yang memuat konten premium sungguhan, konten itu
 * SEHARUSNYA di-fetch dari endpoint backend (Cloud Function/API) yang
 * memverifikasi status premium di server sebelum mengirim datanya,
 * bukan ditaruh statis di HTML/JS client. Guard ini cukup untuk
 * navigasi/UX, tapi bukan pengganti proteksi data di server.
 */

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    location.href = "login.html";
    return;
  }

  let status;
  try {
    // Pengecekan DAN auto-downgrade saat expired sekarang dilakukan di
    // server (Cloud Function checkPremiumStatus), bukan lewat write
    // langsung dari client seperti sebelumnya.
    status = await checkPremiumStatus();
  } catch (error) {
    console.error("Gagal memeriksa status Premium:", error);
    alert("⚠️ Tidak bisa memeriksa status Premium. Coba muat ulang halaman.");
    location.href = "upgrade.html";
    return;
  }

  const isPremium =
    status?.isPremium &&
    status?.premiumExpiry &&
    new Date(status.premiumExpiry) > new Date();

  if (!isPremium) {
    alert("🔒 Materi ini khusus Premium");
    location.href = "upgrade.html";
    return;
  }

  console.log("✅ Premium aktif");
});
