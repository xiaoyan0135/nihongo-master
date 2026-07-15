import { auth, db, getUserData, updateUserData } from "./firebase.config.js";
import {
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import {
  doc,
  updateDoc,
  setDoc,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getT, getCurrentLang, applyTranslations } from "./translations.js";

let currentUser = null;
let currentUserData = null;

// ==================== TOAST NOTIFICATION ====================
function showToast(msg, isError = false) {
  const toast = document.getElementById("toast");
  if (toast) {
    toast.textContent = msg;
    toast.style.background = isError ? "#dc3545" : "#06d6a0";
    toast.style.color = isError ? "white" : "#0d0d14";
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
      toast.style.background = "#06d6a0";
    }, 2500);
  } else {
    alert(msg);
  }
}

// ==================== AUTH SECTION ====================
function renderAuthSection(user, userData) {
  const t = getT();
  const authSection = document.getElementById("authSection");
  const profileCard = document.getElementById("profileCard");

  if (!authSection) return;

  if (!user) {
    authSection.innerHTML = `
      <div class="auth-buttons">
        <a href="login.html" class="auth-btn login">${t.loginBtn}</a>
        <a href="register.html" class="auth-btn register">${t.registerBtn}</a>
      </div>
      <p style="margin-top: 0.8rem; font-size: 0.8rem; color: #8b6b4d;">
        ${t.authPrompt}
      </p>
    `;
    if (profileCard) profileCard.style.display = "none";
  } else {
    const isPremium = userData?.isPremium || false;
    const expiryDate = userData?.premiumExpiry
      ? new Date(userData.premiumExpiry).toLocaleDateString()
      : null;

    authSection.innerHTML = `
      <div class="user-info-card">
        <p><strong>👤 ${userData?.name || user.email?.split("@")[0] || "Pengguna"}</strong></p>
        <p class="user-email">📧 ${user.email}</p>
        <p class="user-email">⭐ ${isPremium ? t.premiumMember : t.freeMember}</p>
        ${isPremium && expiryDate ? `<p class="user-email">${t.premiumUntil} ${expiryDate}</p>` : ""}
        <div class="auth-buttons" style="margin-top: 1rem;">
          <button id="logoutBtn" class="auth-btn logout">${t.logoutBtn}</button>
        </div>
      </div>
    `;
    if (profileCard) profileCard.style.display = "block";

    document
      .getElementById("logoutBtn")
      ?.addEventListener("click", async () => {
        await signOut(auth);
        showToast(t.logoutSuccess);
        setTimeout(() => location.reload(), 800);
      });
  }
}

// ==================== PROFIL ====================
function displayProfile() {
  const t = getT();
  if (!currentUserData) return;

  const nameEl = document.getElementById("display-name");
  const emailEl = document.getElementById("display-email");
  const levelEl = document.getElementById("display-level");
  const premiumEl = document.getElementById("display-premium");
  const avatarEl = document.getElementById("avatar");

  if (nameEl)
    nameEl.textContent =
      currentUserData.name || currentUser?.email?.split("@")[0] || "Pengguna";
  if (emailEl) emailEl.textContent = currentUser?.email || "email@example.com";
  if (levelEl) levelEl.textContent = currentUserData.level || "JLPT N5 Learner";

  if (premiumEl) {
    const isPremium = currentUserData.isPremium || false;
    premiumEl.innerHTML = isPremium ? t.premiumMember : t.freeMember;
    if (isPremium) premiumEl.classList.add("premium-active");
  }

  if (avatarEl && currentUserData.avatar) avatarEl.src = currentUserData.avatar;
}

async function saveProfileToFirebase(profile) {
  if (!currentUser) return;
  await updateUserData(currentUser.uid, {
    name: profile.name,
    level: profile.level,
    avatar: profile.avatar,
  });
}

function setupEditForm() {
  const t = getT();
  const editForm = document.getElementById("editForm");
  const editBtn = document.getElementById("editProfileBtn");
  const saveBtn = document.getElementById("saveProfileBtn");
  const cancelBtn = document.getElementById("cancelEditBtn");

  // Update JLPT level select options with translated labels
  const levelSelect = document.getElementById("inputLevel");
  if (levelSelect) {
    levelSelect.innerHTML = `
      <option value="${t.n5Value}">${t.n5}</option>
      <option value="${t.n4Value}">${t.n4}</option>
      <option value="${t.n3Value}">${t.n3}</option>
      <option value="${t.n2Value}">${t.n2}</option>
      <option value="${t.n1Value}">${t.n1}</option>
    `;
  }

  if (editBtn) {
    editBtn.onclick = function () {
      const inputName = document.getElementById("inputName");
      const inputLevel = document.getElementById("inputLevel");
      if (inputName) inputName.value = currentUserData?.name || "";
      if (inputLevel) inputLevel.value = currentUserData?.level || t.n5Value;
      if (editForm) editForm.classList.add("show");
    };
  }

  if (cancelBtn) {
    cancelBtn.onclick = function () {
      if (editForm) editForm.classList.remove("show");
    };
  }

  if (saveBtn) {
    saveBtn.onclick = async function () {
      const newName = document.getElementById("inputName")?.value.trim() || "";
      const newLevel = document.getElementById("inputLevel")?.value || "";

      const newProfile = {
        name: newName || currentUserData?.name || "Pengguna",
        level: newLevel,
        avatar: currentUserData?.avatar || null,
      };

      await saveProfileToFirebase(newProfile);
      currentUserData = { ...currentUserData, ...newProfile };
      displayProfile();
      if (editForm) editForm.classList.remove("show");
      showToast(t.profileSaved);
    };
  }
}

// ==================== AVATAR ====================
function setupAvatarUpload() {
  const t = getT();
  const avatarInput = document.createElement("input");
  avatarInput.type = "file";
  avatarInput.accept = "image/*";
  avatarInput.style.display = "none";
  document.body.appendChild(avatarInput);

  const changeBtn = document.getElementById("changeAvatarBtn");
  const avatarImg = document.getElementById("avatar");

  const triggerUpload = () => {
    if (!currentUser) {
      showToast(t.loginForAvatar, true);
      return;
    }
    avatarInput.click();
  };

  if (avatarImg) avatarImg.onclick = triggerUpload;
  if (changeBtn) changeBtn.onclick = triggerUpload;

  avatarInput.onchange = async function (e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async function (ev) {
      const img = document.getElementById("avatar");
      if (img) img.src = ev.target.result;

      await updateUserData(currentUser.uid, { avatar: ev.target.result });
      if (currentUserData) currentUserData.avatar = ev.target.result;
      showToast(t.avatarChanged);
    };
    reader.readAsDataURL(file);
  };
}

// ==================== BAHASA ====================
function setupLanguage() {
  const t = getT();
  const langSelect = document.getElementById("language");
  const savedLang = getCurrentLang();

  if (langSelect) {
    langSelect.value = savedLang;
    langSelect.onchange = function () {
      localStorage.setItem("app_lang", this.value);
      showToast(t.langChanged);
      setTimeout(() => location.reload(), 800);
    };
  }
}

// ==================== NOTIFIKASI ====================
function setupNotification() {
  const t = getT();
  const notifToggle = document.getElementById("notification");
  const savedNotif = localStorage.getItem("notif_enabled") === "true";

  if (notifToggle) {
    notifToggle.checked = savedNotif;
    notifToggle.onchange = function () {
      localStorage.setItem("notif_enabled", this.checked);
      showToast(this.checked ? t.notifOn : t.notifOff);

      if (this.checked && Notification.permission === "default") {
        Notification.requestPermission();
      }
    };
  }
}

// ==================== EXPORT / IMPORT ====================
function setupBackup() {
  const t = getT();
  const exportBtn = document.getElementById("exportBtn");
  const importBtn = document.getElementById("importBtn");

  if (exportBtn) {
    exportBtn.onclick = async () => {
      if (!currentUser) {
        showToast(t.loginForExport, true);
        return;
      }
      const userData = await getUserData(currentUser.uid);
      const exportData = {
        user: {
          name: userData.name,
          email: userData.email,
          level: userData.level,
        },
        progress: userData.progress,
        exportedAt: new Date().toISOString(),
      };
      const blob = new Blob([JSON.stringify(exportData, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `nihongo-backup-${new Date().toISOString().split("T")[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(t.exportSuccess);
    };
  }

  if (importBtn) {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = ".json";
    fileInput.style.display = "none";
    document.body.appendChild(fileInput);

    importBtn.onclick = () => {
      if (!currentUser) {
        showToast(t.loginForImport, true);
        return;
      }
      fileInput.click();
    };

    fileInput.onchange = async (e) => {
      const file = e.target.files[0];
      if (!file || !currentUser) return;

      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const data = JSON.parse(event.target.result);
          if (data.progress) {
            await updateUserData(currentUser.uid, { progress: data.progress });
            showToast(t.importSuccess);
            setTimeout(() => location.reload(), 1000);
          } else {
            showToast(t.importInvalidNoProgress, true);
          }
        } catch (error) {
          showToast(t.importInvalidFile, true);
        }
      };
      reader.readAsText(file);
    };
  }
}

// ==================== RESET DATA ====================
function setupReset() {
  const t = getT();
  const resetBtn = document.getElementById("resetBtn");
  if (resetBtn) {
    resetBtn.onclick = async function () {
      if (!currentUser) {
        showToast(t.loginForReset, true);
        return;
      }

      if (confirm(t.resetConfirm)) {
        await updateUserData(currentUser.uid, {
          progress: {
            vocabulary: 0,
            kanji: 0,
            quiz: 0,
            streak: 0,
            n5: { completed: 0, total: 100 },
            n4: { completed: 0, total: 100 },
            n3: { completed: 0, total: 100 },
          },
        });
        showToast(t.resetSuccess);
        setTimeout(() => location.reload(), 1000);
      }
    };
  }
}

// ==================== APPLY STATIC TRANSLATIONS ====================
function applyStaticTranslations() {
  const t = getT();

  // Page title
  document.title = t.pageTitle;

  // Header
  const backBtn = document.querySelector("header .back");
  if (backBtn) backBtn.textContent = t.backBtn;

  const headerTitle = document.querySelector("header h1");
  if (headerTitle) headerTitle.textContent = t.headerTitle;

  // Auth Card
  const authCardTitle = document.querySelector("#authCard h3");
  if (authCardTitle) authCardTitle.textContent = t.authCardTitle;

  // Profile Card
  const profileCardTitle = document.querySelector("#profileCard h3");
  if (profileCardTitle) profileCardTitle.textContent = t.profileCardTitle;

  const labelEls = document.querySelectorAll("#profileCard .info-row label");
  const labelKeys = ["labelName", "labelEmail", "labelLevel", "labelPremium"];
  labelEls.forEach((el, i) => {
    if (t[labelKeys[i]]) el.textContent = t[labelKeys[i]];
  });

  const displayName = document.getElementById("display-name");
  if (displayName && displayName.textContent === "Memuat...")
    displayName.textContent = t.loadingText;

  const changeAvatarBtn = document.getElementById("changeAvatarBtn");
  if (changeAvatarBtn) changeAvatarBtn.textContent = t.changeAvatarBtn;

  const editProfileBtn = document.getElementById("editProfileBtn");
  if (editProfileBtn) editProfileBtn.textContent = t.editProfileBtn;

  const cancelBtn = document.getElementById("cancelEditBtn");
  if (cancelBtn) cancelBtn.textContent = t.cancelBtn;

  const saveBtn = document.getElementById("saveProfileBtn");
  if (saveBtn) saveBtn.textContent = t.saveBtn;

  // Edit form labels
  const formLabels = document.querySelectorAll("#editForm .form-group label");
  if (formLabels[0]) formLabels[0].textContent = t.formLabelName;
  if (formLabels[1]) formLabels[1].textContent = t.formLabelLevel;

  const inputName = document.getElementById("inputName");
  if (inputName) inputName.placeholder = t.inputNamePlaceholder;

  // Preferences Card
  const prefCards = document.querySelectorAll(".card");
  prefCards.forEach((card) => {
    const h3 = card.querySelector("h3");
    if (!h3) return;
    const rows = card.querySelectorAll(".setting-row span:first-child");

    if (
      h3.textContent.includes("Preferensi") ||
      h3.textContent.includes("設定") ||
      h3.textContent.includes("Preferences") ||
      h3.textContent.includes("偏好") ||
      h3.textContent.includes("🎨")
    ) {
      h3.textContent = t.prefCardTitle;
      if (rows[0]) rows[0].textContent = t.langLabel;
      if (rows[1]) rows[1].textContent = t.notifLabel;
    }

    if (
      h3.textContent.includes("Data") ||
      h3.textContent.includes("Backup") ||
      h3.textContent.includes("💾")
    ) {
      h3.textContent = t.backupCardTitle;
      if (rows[0]) rows[0].textContent = t.exportLabel;
      if (rows[1]) rows[1].textContent = t.importLabel;
      if (rows[2]) rows[2].textContent = t.resetLabel;
      const exportBtnEl = document.getElementById("exportBtn");
      const importBtnEl = document.getElementById("importBtn");
      const resetBtnEl = document.getElementById("resetBtn");
      if (exportBtnEl) exportBtnEl.textContent = t.exportBtn;
      if (importBtnEl) importBtnEl.textContent = t.importBtn;
      if (resetBtnEl) resetBtnEl.textContent = t.resetBtn;
    }

    if (
      h3.textContent.includes("Tentang") ||
      h3.textContent.includes("About") ||
      h3.textContent.includes("ℹ️")
    ) {
      h3.textContent = t.aboutCardTitle;
      if (rows[0]) rows[0].textContent = t.versionLabel;
      if (rows[1]) rows[1].textContent = t.developerLabel;
    }
  });

  // Footer
  const footer = document.querySelector("footer");
  if (footer) footer.textContent = t.footer;
}

// ==================== INIT ====================
onAuthStateChanged(auth, async (user) => {
  currentUser = user;

  if (user) {
    currentUserData = await getUserData(user.uid);
    if (!currentUserData) {
      // CATATAN: sama seperti di register.js — isPremium & premiumExpiry
      // SENGAJA tidak disertakan di objek yang dikirim ke Firestore, karena
      // firestore.rules menolak write yang menyentuh field premium terkunci
      // (lockedPremiumFields()), bahkan kalau nilainya false/null. Field itu
      // cuma boleh diisi Cloud Function lewat Admin SDK. Di objek LOKAL
      // (currentUserData) field ini tetap disertakan supaya kode lain yang
      // membaca currentUserData?.isPremium tidak perlu berubah — undefined
      // di Firestore tetap dianggap falsy sama seperti false.
      const newProfile = {
        name: user.email?.split("@")[0] || "Pengguna",
        email: user.email,
        level: "JLPT N5 Learner",
        createdAt: new Date().toISOString(),
        progress: {
          vocabulary: 0,
          kanji: 0,
          quiz: 0,
          streak: 0,
          n5: { completed: 0, total: 100 },
          n4: { completed: 0, total: 100 },
          n3: { completed: 0, total: 100 },
        },
      };
      await updateUserData(user.uid, newProfile);
      currentUserData = {
        ...newProfile,
        isPremium: false,
        premiumExpiry: null,
      };
    }
  }

  // Apply all static translations first
  applyStaticTranslations();

  renderAuthSection(currentUser, currentUserData);

  if (currentUser && currentUserData) {
    displayProfile();
    setupEditForm();
    setupAvatarUpload();
  }

  setupLanguage();
  setupNotification();
  setupBackup();
  setupReset();
});
