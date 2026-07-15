import { auth, db } from "./firebase.config.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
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
function applyLoginTranslations() {
  const t = getT();

  document.title = t.loginPageTitle;

  const subtitle = document.getElementById("subtitle");
  if (subtitle) subtitle.textContent = t.loginSubtitle;

  const emailLabel = document.getElementById("emailLabel");
  if (emailLabel) emailLabel.textContent = t.loginEmailLabel;

  const emailInput = document.getElementById("email");
  if (emailInput) emailInput.placeholder = t.loginEmailPlaceholder;

  const passwordLabel = document.getElementById("passwordLabel");
  if (passwordLabel) passwordLabel.textContent = t.loginPasswordLabel;

  const passwordInput = document.getElementById("password");
  if (passwordInput) passwordInput.placeholder = t.loginPasswordPlaceholder;

  const submitBtn = document.getElementById("submitBtn");
  if (submitBtn) submitBtn.textContent = t.loginSubmitBtn;

  const noAccountText = document.getElementById("noAccountText");
  if (noAccountText) noAccountText.textContent = t.loginNoAccountText;

  const registerLink = document.getElementById("registerLink");
  if (registerLink) registerLink.textContent = t.loginRegisterLink;
}

applyLoginTranslations();

// ==================== LOGIN FORM ====================
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const t = getT();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    showToast(t.loginEmptyFields);
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    showToast(t.loginSuccess, false);
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  } catch (error) {
    let message = t.loginFailedGeneric;
    if (error.code === "auth/user-not-found") message = t.loginUserNotFound;
    else if (error.code === "auth/wrong-password")
      message = t.loginWrongPassword;
    else if (error.code === "auth/invalid-email") message = t.loginInvalidEmail;
    showToast(message);
  }
});
