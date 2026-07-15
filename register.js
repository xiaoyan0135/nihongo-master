import { auth, db } from "./firebase.config.js";
import {
  createUserWithEmailAndPassword,
  deleteUser,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import {
  doc,
  setDoc,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getT } from "./translations.js";

function showToast(msg, isError = true) {
  const toast = document.getElementById("toast");
  if (toast) {
    toast.textContent = msg;
    toast.style.background = isError ? "#dc3545" : "#06d6a0";
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
  } else {
    alert(msg);
  }
}

// ==================== APPLY TRANSLATIONS ====================
function applyRegisterTranslations() {
  const t = getT();

  document.title = t.registerPageTitle;

  const subtitle = document.getElementById("subtitle");
  if (subtitle) subtitle.textContent = t.registerSubtitle;

  const nameLabel = document.getElementById("nameLabel");
  if (nameLabel) nameLabel.textContent = t.registerNameLabel;

  const nameInput = document.getElementById("name");
  if (nameInput) nameInput.placeholder = t.registerNamePlaceholder;

  const emailLabel = document.getElementById("emailLabel");
  if (emailLabel) emailLabel.textContent = t.registerEmailLabel;

  const emailInput = document.getElementById("email");
  if (emailInput) emailInput.placeholder = t.registerEmailPlaceholder;

  const passwordLabel = document.getElementById("passwordLabel");
  if (passwordLabel) passwordLabel.textContent = t.registerPasswordLabel;

  const passwordInput = document.getElementById("password");
  if (passwordInput) passwordInput.placeholder = t.registerPasswordPlaceholder;

  const confirmPasswordLabel = document.getElementById("confirmPasswordLabel");
  if (confirmPasswordLabel)
    confirmPasswordLabel.textContent = t.registerConfirmPasswordLabel;

  const submitBtn = document.getElementById("submitBtn");
  if (submitBtn) submitBtn.textContent = t.registerSubmitBtn;

  const haveAccountText = document.getElementById("haveAccountText");
  if (haveAccountText) haveAccountText.textContent = t.registerHaveAccountText;

  const loginLink = document.getElementById("loginLink");
  if (loginLink) loginLink.textContent = t.registerLoginLink;
}

applyRegisterTranslations();

// ==================== HELPERS ====================
// Kosongkan semua field form supaya user mulai isi dari awal lagi
// setelah registrasi gagal (termasuk saat rollback akun Auth).
function resetRegisterForm() {
  const form = document.getElementById("registerForm");
  if (form) form.reset();
  const nameInput = document.getElementById("name");
  if (nameInput) nameInput.focus();
}

// ==================== REGISTER FORM ====================
document
  .getElementById("registerForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    const t = getT();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!name || !email || !password) {
      showToast(t.registerEmptyFields);
      return;
    }

    if (password !== confirmPassword) {
      showToast(t.registerPasswordMismatch);
      return;
    }

    if (password.length < 6) {
      showToast(t.registerPasswordTooShort);
      return;
    }

    let user = null;

    try {
      // ── Langkah 1: buat akun di Firebase Authentication ──
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      user = userCredential.user;

      try {
        // ── Langkah 2: simpan data profil ke Firestore ──
        // CATATAN: field isPremium & premiumExpiry SENGAJA TIDAK disertakan di
        // sini. Firestore Rules menolak create/update yang menyertakan field
        // premium terkunci (lihat lockedPremiumFields() di firestore.rules),
        // bahkan kalau nilainya false/null. Field itu hanya diisi oleh Cloud
        // Function (verifyGooglePlayPurchase) lewat Admin SDK setelah user
        // benar-benar melakukan pembelian. Kode yang membaca status premium
        // (mis. getUserData / premium-guard.js) harus menganggap isPremium
        // yang undefined/tidak ada sebagai false.
        await setDoc(doc(db, "users", user.uid), {
          name: name,
          email: email,
          level: "Select level",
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
        });
      } catch (firestoreError) {
        // Firestore gagal PADAHAL akun Auth sudah kebuat → akan jadi akun
        // "yatim" (ada di Auth tapi tanpa data profil). Supaya user bisa
        // mendaftar ulang dari awal dengan bersih, hapus lagi akun Auth-nya.
        console.error(
          "Firestore Error, rolling back auth user:",
          firestoreError,
        );
        try {
          await deleteUser(user);
        } catch (deleteError) {
          console.error("Gagal rollback akun Auth:", deleteError);
        }
        throw firestoreError;
      }

      // ── Sukses: langsung arahkan ke halaman Login ──
      showToast(t.registerSuccess, false);
      setTimeout(() => {
        window.location.href = "login.html";
      }, 700);
    } catch (error) {
      console.error("Firebase Error:", error);

      // Email sudah terdaftar → user sebenarnya sudah punya akun,
      // jadi arahkan langsung ke halaman Login (bukan cuma tampilkan toast).
      if (error.code === "auth/email-already-in-use") {
        showToast(t.registerEmailInUse);
        setTimeout(() => {
          window.location.href = "login.html";
        }, 1000);
        return;
      }

      let message = t.registerFailedGeneric;
      if (error.code === "auth/weak-password")
        message = t.registerWeakPasswordErr;
      else if (error.code === "auth/invalid-email")
        message = t.registerInvalidEmailErr;
      showToast(message);

      // Registrasi gagal → kosongkan form, user isi ulang dari awal.
      resetRegisterForm();
    }
  });
