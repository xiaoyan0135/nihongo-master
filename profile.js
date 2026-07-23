import {
  auth,
  getUserData,
  updateUserData,
  checkPremiumStatus,
} from "./firebase.config.js";
import {
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { applyTranslations, getTranslation } from "./translations.js";

let currentUser = null;

// Terapkan terjemahan untuk semua elemen statis (data-i18n) segera saat load.
applyTranslations();

// Load profil
onAuthStateChanged(auth, async (user) => {
  if (user) {
    currentUser = user;
    await loadProfile(user.uid);
  } else {
    window.location.href = "login.html";
  }
});

async function loadProfile(userId) {
  const userData = await getUserData(userId);
  if (!userData) return;

  // Set nama dan email
  document.getElementById("userName").textContent =
    userData.name || getTranslation("profile_defaultName");
  document.getElementById("userEmail").textContent = currentUser.email;

  // Cek premium status dari server (Cloud Function checkPremiumStatus
  // memverifikasi LIVE ke Play Developer API). Fungsi ini TIDAK menerima
  // parameter userId (pakai auth user yang sedang login di server) dan
  // mengembalikan objek { isPremium, premiumExpiry } — bukan boolean.
  const premiumStatus = await checkPremiumStatus();
  const isPremium =
    premiumStatus?.isPremium &&
    premiumStatus?.premiumExpiry &&
    new Date(premiumStatus.premiumExpiry) > new Date();
  const premiumExpiry = premiumStatus?.premiumExpiry;
  const premiumBadge = document.getElementById("premiumBadge");
  const expiryContainer = document.getElementById("expiryContainer");
  const daysLeftDiv = document.getElementById("daysLeft");
  const renewBtn = document.getElementById("renewBtn");

  if (isPremium && premiumExpiry) {
    premiumBadge.innerHTML = getTranslation("premiumMember");
    premiumBadge.style.background = "linear-gradient(135deg, #ffd700, #ffb347)";
    document.getElementById("premiumStatus").textContent =
      getTranslation("profile_statusActive");

    const expiryDate = new Date(premiumExpiry);
    const daysLeft = Math.ceil(
      (expiryDate - new Date()) / (1000 * 60 * 60 * 24),
    );

    expiryContainer.style.display = "block";
    document.getElementById("expiryDate").textContent =
      expiryDate.toLocaleDateString("id-ID");
    daysLeftDiv.textContent = getTranslation(
      "profile_daysLeftTemplate",
    ).replace("{n}", daysLeft);
    daysLeftDiv.style.color = daysLeft < 7 ? "var(--red)" : "var(--yellow)";
  } else {
    premiumBadge.innerHTML = getTranslation("freeMember");
    premiumBadge.style.background = "#ccc";
    document.getElementById("premiumStatus").textContent =
      getTranslation("profile_statusInactive");
    expiryContainer.style.display = "none";
    daysLeftDiv.innerHTML = `<span style="color:#999;">${getTranslation("profile_upgradeLockMsg")}</span>`;
  }

  // Tombol renew
  renewBtn.onclick = () => {
    window.location.href = "upgrade.html";
  };

  // Load statistik
  const progress = userData.progress || {};
  const daysUnit = getTranslation("profile_daysUnit");
  document.getElementById("totalVocab").textContent = progress.vocabulary || 0;
  document.getElementById("totalKanji").textContent = progress.kanji || 0;
  document.getElementById("quizCompleted").textContent = progress.quiz || 0;
  document.getElementById("streak").textContent =
    `${progress.streak || 0} ${daysUnit}`;

  // Progress JLPT
  const n5Progress = progress.n5?.completed || 0;
  const n5Total = progress.n5?.total || 100;
  const n5Percent = Math.round((n5Progress / n5Total) * 100);
  document.getElementById("n5Progress").style.width = `${n5Percent}%`;
  document.getElementById("n5Progress").textContent = `${n5Percent}%`;

  const n4Progress = progress.n4?.completed || 0;
  const n4Total = progress.n4?.total || 100;
  const n4Percent = Math.round((n4Progress / n4Total) * 100);
  document.getElementById("n4Progress").style.width = `${n4Percent}%`;
  document.getElementById("n4Progress").textContent = `${n4Percent}%`;

  // N3 hanya untuk premium
  if (isPremium) {
    const n3Progress = progress.n3?.completed || 0;
    const n3Total = progress.n3?.total || 100;
    const n3Percent = Math.round((n3Progress / n3Total) * 100);
    document.getElementById("n3Progress").style.width = `${n3Percent}%`;
    document.getElementById("n3Progress").textContent = `${n3Percent}%`;
    document
      .getElementById("n3Item")
      .querySelector(".premium-lock-label").style.display = "none";
  } else {
    document.getElementById("n3Progress").style.width = "0%";
    document.getElementById("n3Progress").textContent = getTranslation(
      "profile_premiumLockedText",
    );
    document.getElementById("n3Progress").style.background = "#999";
  }
}

// Export progress
document.getElementById("exportBtn")?.addEventListener("click", async () => {
  const userData = await getUserData(currentUser.uid);
  const blob = new Blob([JSON.stringify(userData.progress)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `nihongo-backup-${new Date().toISOString()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  alert(getTranslation("profile_exportSuccessAlert"));
});

// Import progress
document.getElementById("importBtn")?.addEventListener("click", () => {
  document.getElementById("importFile").click();
});

document.getElementById("importFile")?.addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = async (event) => {
    try {
      const progress = JSON.parse(event.target.result);
      await updateUserData(currentUser.uid, { progress });
      alert(getTranslation("profile_importSuccessAlert"));
      window.location.reload();
    } catch (error) {
      alert(getTranslation("profile_importInvalidAlert"));
    }
  };
  reader.readAsText(file);
});

// Logout
document.getElementById("logoutBtn")?.addEventListener("click", async () => {
  await signOut(auth);
  localStorage.removeItem("userId");
  window.location.href = "login.html";
});
