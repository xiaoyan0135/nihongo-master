import { auth, getPaymentHistory } from "./firebase.config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getTranslation, getCurrentLang, applyTranslations } from "./translations.js";

// Terapkan terjemahan untuk semua elemen statis (data-i18n) segera saat load.
applyTranslations();

// Peta kode bahasa app -> locale untuk Intl/toLocaleDateString.
const LOCALE_MAP = {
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

// Label paket sesuai basePlanId yang dipakai di upgrade.js
// (BASE_PLAN_BY_UI_VALUE) dan Play Console. Reuse key dari upgrade.html
// supaya konsisten dengan nama paket yang sudah diterjemahkan di sana.
function getPlanLabel(basePlanId) {
  if (basePlanId === "monthly-plan") return getTranslation("upg_planMonthlyName");
  if (basePlanId === "yearly-plan") return getTranslation("upg_planYearlyName");
  return basePlanId || "Premium";
}

// Badge status berdasarkan subscriptionState dari Google Play
// (lihat ACTIVE_STATES & dokumentasi subscriptionsv2 di functions/index.js).
function getStateBadge(subscriptionState) {
  const map = {
    SUBSCRIPTION_STATE_ACTIVE: { key: "riw_stateActive", cls: "paid" },
    SUBSCRIPTION_STATE_IN_GRACE_PERIOD: { key: "riw_stateGrace", cls: "other" },
    SUBSCRIPTION_STATE_CANCELED: { key: "riw_stateCanceled", cls: "other" },
    SUBSCRIPTION_STATE_ON_HOLD: { key: "riw_stateOnHold", cls: "other" },
    SUBSCRIPTION_STATE_PAUSED: { key: "riw_statePaused", cls: "other" },
    SUBSCRIPTION_STATE_EXPIRED: { key: "riw_stateExpired", cls: "other" },
  };
  const entry = map[subscriptionState];
  if (!entry) return { text: subscriptionState || "-", cls: "other" };
  return { text: getTranslation(entry.key), cls: entry.cls };
}

// Label event untuk baris riwayat yang berasal dari RTDN (perpanjangan,
// pembatalan, refund, dst — lihat RTDN_TYPE di functions/index.js).
const RTDN_EVENT_KEYS = {
  SUBSCRIPTION_RECOVERED: "riw_eventRecovered",
  SUBSCRIPTION_RENEWED: "riw_eventRenewed",
  SUBSCRIPTION_CANCELED: "riw_stateCanceled",
  SUBSCRIPTION_PURCHASED: "riw_eventPurchased",
  SUBSCRIPTION_ON_HOLD: "riw_eventOnHoldFailed",
  SUBSCRIPTION_IN_GRACE_PERIOD: "riw_eventGracePeriod",
  SUBSCRIPTION_RESTARTED: "riw_eventRestarted",
  SUBSCRIPTION_PRICE_CHANGE_CONFIRMED: "riw_eventPriceChange",
  SUBSCRIPTION_DEFERRED: "riw_eventDeferred",
  SUBSCRIPTION_PAUSED: "riw_statePaused",
  SUBSCRIPTION_PAUSE_SCHEDULE_CHANGED: "riw_eventPauseScheduleChanged",
  SUBSCRIPTION_REVOKED: "riw_eventRevoked",
  SUBSCRIPTION_EXPIRED: "riw_stateExpired",
};

function formatDate(value) {
  if (!value) return "-";
  // Field Firestore Timestamp yang dibaca lewat client SDK punya method
  // .toDate(); fallback ke new Date() kalau suatu saat bentuknya string ISO.
  const date =
    typeof value?.toDate === "function" ? value.toDate() : new Date(value);
  if (isNaN(date.getTime())) return "-";
  const locale = LOCALE_MAP[getCurrentLang()] || "en-US";
  return date.toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getEventLabel(payment) {
  if (payment.type === "purchase") return getTranslation("riw_eventNewPurchase");
  if (payment.type === "rtdn") {
    const key = RTDN_EVENT_KEYS[payment.rtdnType];
    return key ? getTranslation(key) : payment.rtdnType || getTranslation("riw_eventDefault");
  }
  return getTranslation("riw_eventDefault");
}

function renderHistory(payments) {
  const statusEl = document.getElementById("historyStatus");
  const listEl = document.getElementById("historyList");

  if (!payments.length) {
    statusEl.textContent = "";
    listEl.innerHTML = `<div class="history-empty">${getTranslation("riw_emptyState")}</div>`;
    return;
  }

  statusEl.textContent = "";
  const packageLabel = getTranslation("riw_packageLabel");
  const validUntilLabel = getTranslation("riw_validUntil");
  listEl.innerHTML = payments
    .map((p) => {
      const planLabel = getPlanLabel(p.basePlanId);
      const badge = getStateBadge(p.subscriptionState);
      const date = formatDate(p.paidAt);
      const expiryText = p.expiryTime ? formatDate(p.expiryTime) : null;

      return `
        <div class="history-item">
          <div class="history-item-top">
            <span class="history-amount">${packageLabel} ${planLabel}</span>
            <span class="history-status-badge ${badge.cls}">${badge.text}</span>
          </div>
          <div class="history-meta">${getEventLabel(p)} • ${date}</div>
          ${expiryText ? `<div class="history-meta">${validUntilLabel} ${expiryText}</div>` : ""}
        </div>
      `;
    })
    .join("");
}

onAuthStateChanged(auth, async (user) => {
  const statusEl = document.getElementById("historyStatus");

  if (!user) {
    statusEl.textContent = getTranslation("riw_loginPrompt");
    return;
  }

  try {
    const payments = await getPaymentHistory(user.uid);
    renderHistory(payments);
  } catch (error) {
    console.error("Gagal memuat riwayat pembayaran:", error);
    statusEl.textContent = getTranslation("riw_loadError");
  }
});
