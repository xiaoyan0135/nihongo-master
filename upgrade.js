import {
  auth,
  getUserData,
  verifyGooglePlayPurchase,
} from "./firebase.config.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { NativePurchases, PURCHASE_TYPE } from "@capgo/native-purchases";
import { getT, getCurrentLang, applyTranslations } from "./translations.js";

/**
 * KONFIGURASI PRODUK GOOGLE PLAY
 * -------------------------------
 * ID subscription dan base plan ini HARUS sama persis dengan yang dibuat di
 * Play Console > Monetize > Products > Subscriptions. Lihat README-DEPLOY.md.
 */
const SUBSCRIPTION_PRODUCT_ID = "premium_subscription";
const BASE_PLAN_BY_UI_VALUE = {
  monthly: "monthly-plan",
  yearly: "yearly-plan",
};

// Pemetaan kode bahasa aplikasi (lihat LANGUAGE_OPTIONS di translations.js)
// ke locale BCP-47 untuk Intl.NumberFormat / Date#toLocaleDateString.
const INTL_LOCALE_BY_LANG = {
  id: "id-ID",
  en: "en-US",
  ja: "ja-JP",
  zh: "zh-CN",
  ko: "ko-KR",
  vi: "vi-VN",
  my: "my-MM",
  ne: "ne-NP",
  ru: "ru-RU",
  si: "si-LK",
};

function getIntlLocale() {
  return INTL_LOCALE_BY_LANG[getCurrentLang()] || "en-US";
}

/**
 * Ganti placeholder {key} pada string terjemahan dengan nilai dari `vars`.
 * Konvensi placeholder ini sama dengan yang dipakai di halaman lain
 * (mis. listening.js dengan {n}, {pct}, {level}, dst).
 */
function formatTemplate(template, vars) {
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? vars[key] : match,
  );
}

// Cache produk yang diambil dari Google Play (diisi oleh loadPricing()).
// Key = base plan ID (mis. "monthly-plan"), value = objek Product dari plugin.
let productsByBasePlan = {};

// Status global yang menentukan boleh/tidaknya tombol upgrade aktif.
// Tombol hanya aktif jika: user sudah login, BUKAN premium, dan harga
// dari store berhasil dimuat (supaya tidak ada yang membeli dengan
// harga yang belum terverifikasi dari store).
const appState = {
  isAuthReady: false,
  isPremium: false,
  isPricingLoaded: false,
};

function refreshUpgradeButtonAvailability() {
  const upgradeBtn = document.getElementById("upgradeBtn");
  if (!upgradeBtn || upgradeBtn.style.display === "none") return;
  upgradeBtn.disabled = !(
    appState.isAuthReady &&
    !appState.isPremium &&
    appState.isPricingLoaded
  );
}

/**
 * Format harga per bulan (dipakai untuk baris "Setara ¥xxx / bulan" pada
 * paket tahunan) memakai Intl.NumberFormat + currencyCode dari store, supaya
 * jumlah desimal & simbol mata uang otomatis benar per wilayah (mis. JPY/IDR
 * tanpa desimal, USD dengan 2 desimal) — bukan hardcode format Yen.
 */
function formatCurrency(amount, currencyCode) {
  try {
    return new Intl.NumberFormat(getIntlLocale(), {
      style: "currency",
      currency: currencyCode,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch (error) {
    // Fallback kalau currencyCode tidak dikenali Intl untuk alasan apa pun.
    return `${currencyCode} ${amount.toFixed(2)}`;
  }
}

/**
 * Ambil harga produk langsung dari Google Play (bukan hardcode di HTML),
 * lalu render ke kartu paket bulanan & tahunan. Ini penting karena harga
 * bisa berbeda per negara/mata uang lewat regional pricing di Play Console,
 * dan HANYA store yang tahu harga sebenarnya yang akan ditagihkan ke user.
 */
async function loadPricing() {
  const t = getT();
  const priceMonthlyEl = document.getElementById("priceMonthly");
  const noteMonthlyEl = document.getElementById("noteMonthly");
  const priceYearlyEl = document.getElementById("priceYearly");
  const noteYearlyEl = document.getElementById("noteYearly");
  const badgeYearlyEl = document.getElementById("badgeYearly");

  try {
    // Untuk subscription Android dengan beberapa base plan, memanggil
    // getProducts dengan satu productIdentifier mengembalikan satu entri
    // Product per base plan; field `identifier` pada tiap entri berisi
    // base plan ID (bukan product ID) — lihat catatan di definitions.ts
    // plugin @capgo/native-purchases.
    const { products } = await NativePurchases.getProducts({
      productIdentifiers: [SUBSCRIPTION_PRODUCT_ID],
      productType: PURCHASE_TYPE.SUBS,
    });

    productsByBasePlan = {};
    for (const product of products) {
      productsByBasePlan[product.identifier] = product;
    }

    const monthlyProduct = productsByBasePlan[BASE_PLAN_BY_UI_VALUE.monthly];
    const yearlyProduct = productsByBasePlan[BASE_PLAN_BY_UI_VALUE.yearly];

    if (!monthlyProduct || !yearlyProduct) {
      throw new Error("Produk bulanan/tahunan tidak ditemukan di store.");
    }

    priceMonthlyEl.textContent = monthlyProduct.priceString;
    noteMonthlyEl.textContent = t.upg_billedMonthly;

    priceYearlyEl.textContent = yearlyProduct.priceString;

    const monthlyEquivalent = yearlyProduct.price / 12;
    const monthlyEquivalentString = formatCurrency(
      monthlyEquivalent,
      yearlyProduct.currencyCode,
    );

    // Hemat dihitung dari harga store yang sebenarnya, bukan angka tetap,
    // supaya persentasenya selalu akurat untuk setiap mata uang/wilayah.
    const yearlyTotalIfPaidMonthly = monthlyProduct.price * 12;
    const savingsAmount = yearlyTotalIfPaidMonthly - yearlyProduct.price;
    const savingsPercent = Math.max(
      0,
      Math.round((savingsAmount / yearlyTotalIfPaidMonthly) * 100),
    );
    const savingsAmountString = formatCurrency(
      savingsAmount,
      yearlyProduct.currencyCode,
    );

    noteYearlyEl.textContent = formatTemplate(t.upg_yearlyNoteTemplate, {
      monthly: monthlyEquivalentString,
      savings: savingsAmountString,
    });

    if (savingsPercent > 0) {
      badgeYearlyEl.textContent = formatTemplate(t.upg_badgeSave, {
        percent: savingsPercent,
      });
      badgeYearlyEl.style.visibility = "visible";
    } else {
      badgeYearlyEl.style.visibility = "hidden";
    }

    appState.isPricingLoaded = true;
    refreshUpgradeButtonAvailability();
  } catch (error) {
    console.error("Gagal memuat harga dari store:", error);
    priceMonthlyEl.textContent = "—";
    priceYearlyEl.textContent = "—";
    noteMonthlyEl.textContent = t.upg_priceUnavailable;
    noteYearlyEl.textContent = t.upg_priceUnavailableReload;
    badgeYearlyEl.style.visibility = "hidden";
    appState.isPricingLoaded = false;
    showToast(t.upg_toastPriceLoadFailed);
  }
}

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

function getSelectedPlan() {
  const checked = document.querySelector('input[name="plan"]:checked');
  return checked ? checked.value : "monthly";
}

function renderPremiumStatus(statusDiv, premiumExpiry, isAdmin = false) {
  const t = getT();

  if (isAdmin) {
    // Akun admin: akses Premium berasal dari custom claim "admin", bukan
    // dari pembelian Google Play, jadi tidak ada premiumExpiry untuk
    // ditampilkan. Fallback string dipakai kalau key belum ada di
    // translations.js untuk bahasa yang aktif.
    const adminLabel =
      t.upg_adminAccess || "🎉 Akses Premium Admin — aktif tanpa batas waktu";
    statusDiv.innerHTML = `
  <div class="already-premium">
    ${adminLabel}
  </div>
`;
    return;
  }

  statusDiv.innerHTML = `
  <div class="already-premium">
    ${t.upg_alreadyPremium}<br>
    <small>
      ${t.upg_validUntil}
      ${new Date(premiumExpiry).toLocaleDateString(getIntlLocale())}
    </small>
  </div>
`;
}

function showPremiumUi({
  statusDiv,
  upgradeBtn,
  manageBtn,
  historyLink,
  premiumExpiry,
  isAdmin = false,
}) {
  renderPremiumStatus(statusDiv, premiumExpiry, isAdmin);

  upgradeBtn.style.display = "none";
  const planSelector = document.getElementById("planSelector");
  if (planSelector) planSelector.style.display = "none";

  if (isAdmin) {
    // Admin tidak punya langganan Google Play sungguhan untuk dikelola,
    // jadi sembunyikan tombol "Kelola Langganan" & link riwayat pembayaran
    // supaya tidak membingungkan / membuka halaman kelola yang kosong.
    manageBtn.style.display = "none";
    historyLink.style.display = "none";
    return;
  }

  manageBtn.style.display = "";
  manageBtn.onclick = handleManageClick;

  historyLink.style.display = "inline-block";
}

async function handleUpgradeClick(event) {
  const t = getT();
  const btn = event.currentTarget;

  if (!appState.isPricingLoaded) {
    showToast(t.upg_toastPriceLoading);
    return;
  }

  setButtonLoading(btn, true);

  try {
    const { isBillingSupported } = await NativePurchases.isBillingSupported();
    if (!isBillingSupported) {
      showToast(t.upg_toastNotSupported);
      setButtonLoading(btn, false);
      return;
    }

    const uid = auth.currentUser?.uid;
    if (!uid) {
      showToast(t.upg_toastLoginRequired);
      setButtonLoading(btn, false);
      return;
    }

    const plan = getSelectedPlan();
    const planIdentifier = BASE_PLAN_BY_UI_VALUE[plan];

    // appAccountToken dikirim ke Google Play sebagai "obfuscatedAccountId".
    // Cloud Function verifyGooglePlayPurchase memakai ini untuk memastikan
    // purchaseToken benar-benar milik user yang sedang login, bukan
    // dipasang paksa untuk akun lain. uid Firebase sudah berupa string acak
    // (bukan PII seperti email), jadi aman dipakai langsung di sini.
    const result = await NativePurchases.purchaseProduct({
      productIdentifier: SUBSCRIPTION_PRODUCT_ID,
      planIdentifier,
      productType: PURCHASE_TYPE.SUBS,
      appAccountToken: uid,
      // Verifikasi & acknowledge dilakukan di server (lebih aman) —
      // lihat verifyGooglePlayPurchase di functions/index.js.
      autoAcknowledgePurchases: false,
    });

    if (!result.purchaseToken) {
      throw new Error("Purchase token tidak diterima dari Google Play.");
    }

    // Aktivasi Premium yang sesungguhnya terjadi di server, setelah
    // purchaseToken diverifikasi ke Play Developer API.
    const { isPremium, premiumExpiry } = await verifyGooglePlayPurchase(
      result.purchaseToken,
    );

    if (isPremium) {
      showToast(t.upg_toastPaymentSuccess, "success");
      const statusDiv = document.getElementById("premiumStatusMessage");
      const manageBtn = document.getElementById("manageBtn");
      const historyLink = document.getElementById("historyLink");
      showPremiumUi({
        statusDiv,
        upgradeBtn: btn,
        manageBtn,
        historyLink,
        premiumExpiry,
      });
    } else {
      showToast(t.upg_toastVerifyFailed);
      setButtonLoading(btn, false);
    }
  } catch (error) {
    console.error("Gagal melakukan pembelian:", error);
    if (
      String(error?.message || "")
        .toLowerCase()
        .includes("cancel")
    ) {
      // User membatalkan sendiri dari popup Google Play — tidak perlu toast error.
    } else {
      showToast(t.upg_toastPurchaseFailed);
    }
    setButtonLoading(btn, false);
  }
}

/**
 * Cek custom claim "admin" pada ID token Firebase Auth user yang sedang
 * login. Claim ini di-set oleh Cloud Function `syncAdminPremiumClaim`
 * setiap kali dokumen admins/{uid} dibuat/dihapus di Firestore — lihat
 * functions/index.js.
 *
 * forceRefresh=true dipakai supaya perubahan status admin terbaru langsung
 * kebaca, bukan token lama yang sudah di-cache browser (token biasa cuma
 * refresh otomatis tiap ~1 jam atau saat login ulang).
 */
async function checkIsAdminClaim(user) {
  try {
    const tokenResult = await user.getIdTokenResult(true);
    return Boolean(tokenResult.claims?.admin);
  } catch (error) {
    console.error("Gagal memeriksa status admin:", error);
    return false;
  }
}

async function handleManageClick(event) {
  const t = getT();
  const btn = event.currentTarget;
  setButtonLoading(btn, true);
  try {
    // Kelola/batalkan langganan dibuka lewat halaman native Google Play —
    // tidak perlu server, Google Play yang jadi sumber kebenaran.
    await NativePurchases.manageSubscriptions();
  } catch (error) {
    console.error("Gagal membuka halaman kelola langganan:", error);
    showToast(t.upg_toastManageFailed);
  } finally {
    setButtonLoading(btn, false);
  }
}

/**
 * Kalau ada pembelian yang sudah PURCHASED di Google Play tapi belum
 * tercatat Premium di Firestore (mis. verifikasi gagal karena app ditutup
 * sebelum sempat request server, atau app baru diinstal ulang), coba
 * verifikasi ulang di sini secara diam-diam.
 */
async function syncExistingPurchases() {
  try {
    const { purchases } = await NativePurchases.getPurchases({
      productType: PURCHASE_TYPE.SUBS,
    });
    const activePurchase = purchases.find(
      (p) =>
        p.productIdentifier === SUBSCRIPTION_PRODUCT_ID &&
        (p.purchaseState === "PURCHASED" || p.purchaseState === "1"),
    );
    if (activePurchase?.purchaseToken) {
      return await verifyGooglePlayPurchase(activePurchase.purchaseToken);
    }
  } catch (error) {
    console.error("Gagal sinkronisasi pembelian yang sudah ada:", error);
  }
  return null;
}

// Terapkan terjemahan ke seluruh elemen ber-atribut data-i18n/-placeholder/
// -title/-aria-label, lalu set judul halaman secara manual (mengikuti pola
// halaman lain seperti listening.js yang punya key page-title sendiri,
// mis. `upg_pageTitle`, bukan key global `pageTitle`).
applyTranslations();
document.title = getT().upg_pageTitle;
document.documentElement.lang = getCurrentLang();

// Harga dari store tidak butuh login, jadi dimuat segera saat halaman
// dibuka, paralel dengan pengecekan status auth/premium di bawah.
loadPricing();

onAuthStateChanged(auth, async (user) => {
  const t = getT();
  const statusDiv = document.getElementById("premiumStatusMessage");
  const upgradeBtn = document.getElementById("upgradeBtn");
  const manageBtn = document.getElementById("manageBtn");
  const historyLink = document.getElementById("historyLink");

  // State awal sambil menunggu status diketahui, supaya tombol tidak
  // sempat terlihat aktif sebelum status premium benar-benar dicek.
  appState.isAuthReady = false;
  refreshUpgradeButtonAvailability();

  if (!user) {
    statusDiv.innerHTML = t.upg_statusLoginRequired;
    return;
  }

  // Admin dicek lebih dulu: kalau akun punya custom claim "admin", langsung
  // kasih akses Premium penuh tanpa perlu cek data pembelian sama sekali.
  // Ini sengaja TIDAK menyentuh/menulis field isPremium atau premiumExpiry
  // di Firestore, supaya tidak pernah bentrok dengan data langganan Google
  // Play asli milik akun tsb (kalau suatu saat admin juga pernah bayar).
  const isAdmin = await checkIsAdminClaim(user);
  console.log("DEBUG uid:", user.uid, "isAdmin:", isAdmin);
  if (isAdmin) {
    appState.isPremium = true;
    appState.isAuthReady = true;
    showPremiumUi({
      statusDiv,
      upgradeBtn,
      manageBtn,
      historyLink,
      premiumExpiry: null,
      isAdmin: true,
    });
    return;
  }

  let userData;
  try {
    userData = await getUserData(user.uid);
  } catch (error) {
    console.error("Gagal memuat data user:", error);
    statusDiv.innerHTML = t.upg_statusLoadFailed;
    return;
  }

  let isPremium =
    userData?.isPremium &&
    userData?.premiumExpiry &&
    new Date(userData.premiumExpiry) > new Date();
  let premiumExpiry = userData?.premiumExpiry;

  if (!isPremium) {
    // Belum tercatat Premium di Firestore — cek dulu barangkali ada
    // pembelian Google Play yang belum sempat diverifikasi.
    const synced = await syncExistingPurchases();
    if (synced?.isPremium) {
      isPremium = true;
      premiumExpiry = synced.premiumExpiry;
    }
  }

  appState.isPremium = Boolean(isPremium);
  appState.isAuthReady = true;

  if (isPremium) {
    showPremiumUi({
      statusDiv,
      upgradeBtn,
      manageBtn,
      historyLink,
      premiumExpiry,
    });
  } else {
    upgradeBtn.onclick = handleUpgradeClick;
    refreshUpgradeButtonAvailability();
  }
});
