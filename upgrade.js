import {
  auth,
  getUserData,
  createCheckoutSession,
  openBillingPortal,
} from "./firebase.config.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

function showToast(msg, variant = "") {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.className = variant ? `show ${variant}` : "show";

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

function setButtonLoading(btn, isLoading) {
  const textEl = btn.querySelector(".btn-text");
  const loadingEl = btn.querySelector(".btn-loading");
  btn.disabled = isLoading;
  if (textEl) textEl.style.display = isLoading ? "none" : "";
  if (loadingEl) loadingEl.style.display = isLoading ? "" : "none";
}

async function handleUpgradeClick(event) {
  const btn = event.currentTarget;
  setButtonLoading(btn, true);

  try {
    // Satu-satunya jalan resmi untuk mengaktifkan Premium: buat Stripe
    // Checkout Session di server (Cloud Function), lalu redirect ke sana.
    // Premium baru benar-benar aktif setelah webhook Stripe mengonfirmasi
    // pembayaran (lihat functions/index.js), bukan di sini.
    const url = await createCheckoutSession();
    window.location.href = url;
  } catch (error) {
    console.error("Gagal membuat sesi checkout:", error);
    showToast("❌ Gagal memulai pembayaran. Coba lagi sebentar lagi.");
    setButtonLoading(btn, false);
  }
}

async function handleManageClick(event) {
  const btn = event.currentTarget;
  setButtonLoading(btn, true);

  try {
    // Kelola/batalkan langganan dilakukan lewat Stripe Customer Portal,
    // bukan write manual ke Firestore dari client.
    const url = await openBillingPortal();
    window.location.href = url;
  } catch (error) {
    console.error("Gagal membuka portal langganan:", error);
    showToast("❌ Gagal membuka halaman kelola langganan.");
    setButtonLoading(btn, false);
  }
}

function handleReturnFromCheckout() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("checkout") === "success") {
    showToast(
      "✅ Pembayaran diterima! Memproses aktivasi Premium...",
      "success",
    );
  } else if (params.get("checkout") === "canceled") {
    showToast("Pembayaran dibatalkan.");
  }
  if (params.has("checkout")) {
    params.delete("checkout");
    const newUrl = `${window.location.pathname}${params.toString() ? "?" + params.toString() : ""}`;
    window.history.replaceState({}, "", newUrl);
  }
}

handleReturnFromCheckout();

onAuthStateChanged(auth, async (user) => {
  const statusDiv = document.getElementById("premiumStatusMessage");
  const upgradeBtn = document.getElementById("upgradeBtn");
  const manageBtn = document.getElementById("manageBtn");
  const historyLink = document.getElementById("historyLink");

  // State awal sambil menunggu status diketahui, supaya tombol tidak
  // sempat terlihat aktif sebelum status premium benar-benar dicek.
  upgradeBtn.disabled = true;

  if (!user) {
    statusDiv.innerHTML = "🔐 Silakan login terlebih dahulu";
    return;
  }

  let userData;
  try {
    userData = await getUserData(user.uid);
  } catch (error) {
    console.error("Gagal memuat data user:", error);
    statusDiv.innerHTML =
      "⚠️ Gagal memuat status Premium. Coba muat ulang halaman.";
    return;
  }

  const isPremium =
    userData?.isPremium &&
    userData?.premiumExpiry &&
    new Date(userData.premiumExpiry) > new Date();

  if (isPremium) {
    statusDiv.innerHTML = `
  <div class="already-premium">
    🎉 Anda sudah Premium Member!<br>
    <small>
      Berlaku sampai:
      ${new Date(userData.premiumExpiry).toLocaleDateString("id-ID")}
    </small>
  </div>
`;
    // Tombol upgrade utama disembunyikan; kelola/batalkan langganan lewat
    // Stripe Customer Portal via tombol "Kelola Langganan".
    upgradeBtn.style.display = "none";

    manageBtn.style.display = "";
    manageBtn.onclick = handleManageClick;

    historyLink.style.display = "inline-block";
  } else {
    upgradeBtn.disabled = false;
    upgradeBtn.onclick = handleUpgradeClick;
  }
});
