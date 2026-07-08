import { auth, db } from "./firebase-config.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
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

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        name: name,
        email: email,
        level: "JLPT N5 Learner",
        isPremium: false,
        premiumExpiry: null,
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

      showToast(t.registerSuccess, false);
      setTimeout(() => {
        window.location.href = "setting.html";
      }, 1000);
    } catch (error) {
      console.error("Firebase Error:", error);
      alert(error.code + "\n" + error.message);
    }
  });
