import { auth, getPaymentHistory } from "./firebase.config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

function formatCurrency(amountInSmallestUnit, currency) {
  // Stripe menyimpan amount dalam satuan terkecil mata uang (mis. sen untuk
  // USD). Yen Jepang (JPY) tidak punya sub-unit, jadi tidak perlu dibagi 100.
  const zeroDecimalCurrencies = ["jpy", "krw", "vnd"];
  const amount = zeroDecimalCurrencies.includes(currency?.toLowerCase())
    ? amountInSmallestUnit
    : amountInSmallestUnit / 100;

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: (currency || "JPY").toUpperCase(),
    maximumFractionDigits: 0,
  }).format(amount);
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
      const date = p.paidAt
        ? new Date(p.paidAt).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : "-";
      const amountText = formatCurrency(p.amount, p.currency);
      const badgeClass = p.status === "paid" ? "paid" : "other";
      const badgeText = p.status === "paid" ? "✅ Lunas" : p.status;
      const invoiceLink = p.invoiceUrl
        ? `<a href="${p.invoiceUrl}" target="_blank" rel="noopener" class="history-invoice-link">Lihat invoice ↗</a>`
        : "";

      return `
        <div class="history-item">
          <div class="history-item-top">
            <span class="history-amount">${amountText}</span>
            <span class="history-status-badge ${badgeClass}">${badgeText}</span>
          </div>
          <div class="history-meta">${p.description || "Langganan Premium"} • ${date}</div>
          ${invoiceLink}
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
