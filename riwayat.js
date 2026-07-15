import { auth, getPaymentHistory } from "./firebase.config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

// Label paket sesuai basePlanId yang dipakai di upgrade.js
// (BASE_PLAN_BY_UI_VALUE) dan Play Console.
const PLAN_LABELS = {
  "monthly-plan": "Bulanan",
  "yearly-plan": "Tahunan",
};

// Badge status berdasarkan subscriptionState dari Google Play
// (lihat ACTIVE_STATES & dokumentasi subscriptionsv2 di functions/index.js).
const STATE_BADGES = {
  SUBSCRIPTION_STATE_ACTIVE: { text: "✅ Aktif", cls: "paid" },
  SUBSCRIPTION_STATE_IN_GRACE_PERIOD: {
    text: "⏳ Masa Tenggang",
    cls: "other",
  },
  SUBSCRIPTION_STATE_CANCELED: { text: "🚫 Dibatalkan", cls: "other" },
  SUBSCRIPTION_STATE_ON_HOLD: { text: "⏸️ Ditahan", cls: "other" },
  SUBSCRIPTION_STATE_PAUSED: { text: "⏸️ Dijeda", cls: "other" },
  SUBSCRIPTION_STATE_EXPIRED: { text: "⌛ Berakhir", cls: "other" },
};

// Label event untuk baris riwayat yang berasal dari RTDN (perpanjangan,
// pembatalan, refund, dst — lihat RTDN_TYPE di functions/index.js).
const RTDN_EVENT_LABELS = {
  SUBSCRIPTION_RECOVERED: "🔄 Langganan dipulihkan",
  SUBSCRIPTION_RENEWED: "🔁 Diperpanjang otomatis",
  SUBSCRIPTION_CANCELED: "🚫 Dibatalkan",
  SUBSCRIPTION_PURCHASED: "🎉 Pembelian",
  SUBSCRIPTION_ON_HOLD: "⏸️ Ditahan (pembayaran gagal)",
  SUBSCRIPTION_IN_GRACE_PERIOD: "⏳ Masuk masa tenggang",
  SUBSCRIPTION_RESTARTED: "▶️ Diaktifkan ulang",
  SUBSCRIPTION_PRICE_CHANGE_CONFIRMED: "💴 Perubahan harga dikonfirmasi",
  SUBSCRIPTION_DEFERRED: "⏭️ Ditunda",
  SUBSCRIPTION_PAUSED: "⏸️ Dijeda",
  SUBSCRIPTION_PAUSE_SCHEDULE_CHANGED: "📅 Jadwal jeda diubah",
  SUBSCRIPTION_REVOKED: "❌ Dicabut",
  SUBSCRIPTION_EXPIRED: "⌛ Berakhir",
};

function formatDate(value) {
  if (!value) return "-";
  // Field Firestore Timestamp yang dibaca lewat client SDK punya method
  // .toDate(); fallback ke new Date() kalau suatu saat bentuknya string ISO.
  const date =
    typeof value?.toDate === "function" ? value.toDate() : new Date(value);
  if (isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getEventLabel(payment) {
  if (payment.type === "purchase") return "🎉 Pembelian baru";
  if (payment.type === "rtdn") {
    return (
      RTDN_EVENT_LABELS[payment.rtdnType] ||
      payment.rtdnType ||
      "Update langganan"
    );
  }
  return "Update langganan";
}

function renderHistory(payments) {
  const statusEl = document.getElementById("historyStatus");
  const listEl = document.getElementById("historyList");

  if (!payments.length) {
    statusEl.textContent = "";
    listEl.innerHTML = `<div class="history-empty">📄 Belum ada riwayat pembayaran.</div>`;
    return;
  }

  statusEl.textContent = "";
  listEl.innerHTML = payments
    .map((p) => {
      const planLabel = PLAN_LABELS[p.basePlanId] || p.basePlanId || "Premium";
      const badge = STATE_BADGES[p.subscriptionState] || {
        text: p.subscriptionState || "-",
        cls: "other",
      };
      const date = formatDate(p.paidAt);
      const expiryText = p.expiryTime ? formatDate(p.expiryTime) : null;

      return `
        <div class="history-item">
          <div class="history-item-top">
            <span class="history-amount">Paket ${planLabel}</span>
            <span class="history-status-badge ${badge.cls}">${badge.text}</span>
          </div>
          <div class="history-meta">${getEventLabel(p)} • ${date}</div>
          ${expiryText ? `<div class="history-meta">Berlaku hingga: ${expiryText}</div>` : ""}
        </div>
      `;
    })
    .join("");
}

onAuthStateChanged(auth, async (user) => {
  const statusEl = document.getElementById("historyStatus");

  if (!user) {
    statusEl.textContent = "🔐 Silakan login terlebih dahulu";
    return;
  }

  try {
    const payments = await getPaymentHistory(user.uid);
    renderHistory(payments);
  } catch (error) {
    console.error("Gagal memuat riwayat pembayaran:", error);
    statusEl.textContent = "⚠️ Gagal memuat riwayat. Coba muat ulang halaman.";
  }
});
