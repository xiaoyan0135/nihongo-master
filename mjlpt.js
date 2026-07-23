/* ═══════════════════════════════════════════════════════════════════════════
   MJLPT.JS — My JLPT Page (Daftar Sendiri vs Jasa Pendaftaran via Admin)
   ═══════════════════════════════════════════════════════════════════════════ */

import { auth, db, storage } from "./firebase.config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import {
  ref,
  uploadBytes,
  getDownloadURL,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js";
import {
  collection,
  addDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import {
  applyTranslations,
  getTranslation,
  getCurrentLang,
} from "./translations.js";

/**
 * KONFIGURASI JASA PENDAFTARAN
 * -----------------------------
 * JLPT_BASE_FEE_YEN: biaya resmi JLPT (cek berkala di info.jees-jlpt.jp,
 * bisa berubah tiap periode ujian). SATU-SATUNYA tempat yang perlu diubah
 * kalau biaya resmi berubah — dipakai otomatis di tab Jadwal, tab Info
 * Level, form pendaftaran, dan data pesanan yang disimpan ke Firestore.
 * SERVICE_FEE_YEN: biaya jasa admin untuk mendaftarkan customer secara
 * manual — GANTI SESUAI TARIF JASA KAMU SENDIRI, sengaja di-set 0 dulu
 * supaya tidak ada angka yang dikarang.
 * ADMIN_BANK_INFO: rekening tujuan transfer customer — WAJIB DIISI REKENING
 * ASLI sebelum fitur ini dipakai customer sungguhan. Selama masih placeholder
 * ini, form akan menampilkan peringatan supaya tidak sengaja dipakai live.
 */
const JLPT_BASE_FEE_YEN = 7500;
const SERVICE_FEE_YEN = 0; // TODO: ganti sesuai tarif jasa kamu
const ADMIN_BANK_INFO = {
  configured: false, // ganti jadi true setelah field di bawah diisi rekening asli
  bankName: "ISI REKENING ASLI",
  accountNumber: "ISI REKENING ASLI",
  accountHolder: "ISI REKENING ASLI",
};

// Kode QRIS admin (statis, dipakai untuk SEMUA nominal — jumlah yang harus
// dibayar tetap ditampilkan terpisah di instruksi, customer isi manual saat
// scan). Upload gambar QR-nya ke Firebase Storage, lalu isi URL publiknya.
const ADMIN_QRIS_INFO = {
  configured: false, // ganti jadi true setelah field di bawah diisi data asli
  merchantName: "ISI NAMA MERCHANT ASLI",
  qrisImageUrl: "", // URL gambar kode QRIS
};

// Kode QR PayPay pribadi admin (dari menu "Terima" di aplikasi PayPay).
// Sama seperti QRIS — customer scan dari aplikasi PayPay mereka sendiri.
const ADMIN_PAYPAY_INFO = {
  configured: true, // ganti jadi true setelah field di bawah diisi data asli
  accountName: "サリフ",
  qrImageUrl:
    "https://firebasestorage.googleapis.com/v0/b/nihongo-master-91287.firebasestorage.app/o/17846897684671118160589712501969.jpg?alt=media&token=4d425db4-eeac-4d5b-adb1-a8c289dbeb68", // URL gambar kode QR PayPay (dari menu Terima di app PayPay)
};

// Nomor e-wallet admin (GoPay/OVO/DANA/ShopeePay/dll).
const ADMIN_EWALLET_INFO = {
  configured: false, // ganti jadi true setelah field di bawah diisi data asli
  provider: "ISI PROVIDER ASLI (GoPay/OVO/DANA/ShopeePay)",
  number: "ISI NOMOR ASLI",
  accountHolder: "ISI NAMA PEMILIK ASLI",
};

// Teks periode batas pendaftaran (24 Juli 2026 – 7 September 2026, 17:00) —
// sama untuk semua level, disediakan per bahasa supaya ikut berubah saat
// pengguna ganti bahasa. Kalau periode berubah tiap musim ujian, cukup
// update semua baris di bawah ini.
const SCHEDULE_DEADLINE_TEXT = {
  id: "24 Juli 2026 – 7 September 2026, pukul 17:00",
  en: "July 24 – September 7, 2026, 17:00",
  ja: "2026年7月24日～9月7日 17:00まで",
  zh: "2026年7月24日至9月7日 17:00截止",
  ko: "2026년 7월 24일 ~ 9월 7일 17:00까지",
  vi: "Từ 24/7/2026 đến 17:00 ngày 7/9/2026",
  my: "၂၀၂၆ ဇူလိုင် ၂၄ မှ စက်တင်ဘာ ၇ ညနေ ၁၇:၀၀ အထိ",
  ne: "2026 जुलाई 24 देखि सेप्टेम्बर 7, साँझ 17:00 सम्म",
  ru: "24 июля – 7 сентября 2026, до 17:00",
  si: "2026 ජූලි 24 සිට සැප්තැම්බර් 7 ප.ව. 17:00 දක්වා",
};

// ==================== DATA ====================
const scheduleData = [
  {
    level: "N1",
    date: "7 Desember 2026 (Minggu)",
    time: "13:30 – 16:40",
  },
  {
    level: "N2",
    date: "7 Desember 2026 (Minggu)",
    time: "09:00 – 12:10",
  },
  {
    level: "N3",
    date: "6 Desember 2026 (Sabtu)",
    time: "13:30 – 16:10",
  },
  {
    level: "N4",
    date: "6 Desember 2026 (Sabtu)",
    time: "09:00 – 11:40",
  },
  {
    level: "N5",
    date: "6 Desember 2026 (Sabtu)",
    time: "09:00 – 10:50",
  },
];

const locationData = [
  {
    city: "Tokyo (東京)",
    name: "Waseda University",
    jp: "早稲田大学",
    area: "Kanto",
    capacity: "10,000",
    maps: "https://maps.google.com/?q=Waseda+University+Tokyo",
  },
  {
    city: "Tokyo (東京)",
    name: "Meiji University",
    jp: "明治大学",
    area: "Kanto",
    capacity: "8,000",
    maps: "https://maps.google.com/?q=Meiji+University+Tokyo",
  },
  {
    city: "Osaka (大阪)",
    name: "Osaka University",
    jp: "大阪大学",
    area: "Kansai",
    capacity: "7,000",
    maps: "https://maps.google.com/?q=Osaka+University",
  },
  {
    city: "Kyoto (京都)",
    name: "Kyoto University",
    jp: "京都大学",
    area: "Kansai",
    capacity: "6,000",
    maps: "https://maps.google.com/?q=Kyoto+University",
  },
  {
    city: "Nagoya (名古屋)",
    name: "Nagoya University",
    jp: "名古屋大学",
    area: "Chubu",
    capacity: "5,000",
    maps: "https://maps.google.com/?q=Nagoya+University",
  },
  {
    city: "Sapporo (札幌)",
    name: "Hokkaido University",
    jp: "北海道大学",
    area: "Hokkaido",
    capacity: "4,000",
    maps: "https://maps.google.com/?q=Hokkaido+University",
  },
  {
    city: "Fukuoka (福岡)",
    name: "Kyushu University",
    jp: "九州大学",
    area: "Kyushu",
    capacity: "5,000",
    maps: "https://maps.google.com/?q=Kyushu+University",
  },
  {
    city: "Sendai (仙台)",
    name: "Tohoku University",
    jp: "東北大学",
    area: "Tohoku",
    capacity: "3,500",
    maps: "https://maps.google.com/?q=Tohoku+University",
  },
  {
    city: "Hiroshima (広島)",
    name: "Hiroshima University",
    jp: "広島大学",
    area: "Chugoku",
    capacity: "3,000",
    maps: "https://maps.google.com/?q=Hiroshima+University",
  },
  {
    city: "Niigata (新潟)",
    name: "Niigata University",
    jp: "新潟大学",
    area: "Hokuriku",
    capacity: "2,500",
    maps: "https://maps.google.com/?q=Niigata+University",
  },
];

const flowData = [
  {
    timeKey: "mjFlowStep1Time",
    titleKey: "mjFlowStep1Title",
    descKey: "mjFlowStep1Desc",
  },
  {
    timeKey: "mjFlowStep2Time",
    titleKey: "mjFlowStep2Title",
    descKey: "mjFlowStep2Desc",
  },
  {
    timeKey: "mjFlowStep3Time",
    titleKey: "mjFlowStep3Title",
    descKey: "mjFlowStep3Desc",
  },
  {
    timeKey: "mjFlowStep4Time",
    titleKey: "mjFlowStep4Title",
    descKey: "mjFlowStep4Desc",
  },
  {
    timeKey: "mjFlowStep5Time",
    titleKey: "mjFlowStep5Title",
    descKey: "mjFlowStep5Desc",
  },
  {
    timeKey: "mjFlowStep6Time",
    titleKey: "mjFlowStep6Title",
    descKey: "mjFlowStep6Desc",
  },
  {
    timeKey: "mjFlowStep7Time",
    titleKey: "mjFlowStep7Title",
    descKey: "mjFlowStep7Desc",
  },
];

const levelInfoData = [
  {
    level: "N1",
    name: "N1 — マスター",
    descKey: "mjInfoDescN1",
    statNums: [2000, 10000],
    statMinutes: 180,
  },
  {
    level: "N2",
    name: "N2 — アッパー中級",
    descKey: "mjInfoDescN2",
    statNums: [1000, 6000],
    statMinutes: 155,
  },
  {
    level: "N3",
    name: "N3 — 中級",
    descKey: "mjInfoDescN3",
    statNums: [650, 3750],
    statMinutes: 140,
  },
  {
    level: "N4",
    name: "N4 — 初中級",
    descKey: "mjInfoDescN4",
    statNums: [300, 1500],
    statMinutes: 125,
  },
  {
    level: "N5",
    name: "N5 — 初級",
    descKey: "mjInfoDescN5",
    statNums: [100, 800],
    statMinutes: 105,
  },
];

// ==================== RENDER ====================
function renderSchedule() {
  const container = document.getElementById("schedule-grid");
  if (!container) return;
  const deadlineText =
    SCHEDULE_DEADLINE_TEXT[getCurrentLang()] || SCHEDULE_DEADLINE_TEXT.en;
  container.innerHTML = scheduleData
    .map(
      (item) => `
    <div class="schedule-card" data-level="${item.level}">
      <div class="level-badge ${item.level.toLowerCase()}">${item.level}</div>
      <div class="schedule-info">
        <div class="info-row"><span class="info-icon">📅</span><div><div class="info-label">${getTranslation(
          "mjScheduleExamDate",
        )}</div><div class="info-value">${item.date}</div></div></div>
        <div class="info-row"><span class="info-icon">🕙</span><div><div class="info-label">${getTranslation(
          "mjScheduleExamTime",
        )}</div><div class="info-value">${item.time}</div></div></div>
        <div class="info-row"><span class="info-icon">💰</span><div><div class="info-label">${getTranslation(
          "mjScheduleFee",
        )}</div><div class="info-value">${formatYen(
        JLPT_BASE_FEE_YEN,
      )}</div></div></div>
        <div class="info-row"><span class="info-icon">⏰</span><div><div class="info-label">${getTranslation(
          "mjScheduleDeadline",
        )}</div><div class="info-value">${deadlineText}</div><div class="info-note" style="font-size:12px;opacity:0.7;margin-top:4px;">${getTranslation(
        "mjScheduleDeadlineNote",
      )}</div></div></div>
      </div>
    </div>
  `,
    )
    .join("");
}

function renderLocation() {
  const container = document.getElementById("location-list");
  if (!container) return;
  const areas = {};
  locationData.forEach((loc) => {
    if (!areas[loc.area]) areas[loc.area] = [];
    areas[loc.area].push(loc);
  });
  const participantsLabel = getTranslation("mjLocationParticipants");
  const mapsLabel = getTranslation("mjLocationOpenMaps");
  let html = "";
  for (const [area, locations] of Object.entries(areas)) {
    html += `<div class="area-group"><div class="area-title">📍 ${area}地方</div>`;
    locations.forEach((item) => {
      html += `<div class="location-card"><div class="location-top"><div class="city-badge">🎌 ${item.city}</div><div class="capacity-badge">👥 ${item.capacity} ${participantsLabel}</div></div>
        <div class="location-detail"><div class="loc-name">${item.name}</div><div class="loc-jp">${item.jp}</div>
        <a href="${item.maps}" target="_blank" class="maps-btn">${mapsLabel}</a></div></div>`;
    });
    html += `</div>`;
  }
  container.innerHTML = html;
}

function renderFlow() {
  const container = document.getElementById("flow-list");
  if (!container) return;
  container.innerHTML = flowData
    .map(
      (item, i) =>
        `<div class="flow-item"><div class="flow-num">${
          i + 1
        }</div><div class="flow-body"><div class="flow-time">⏰ ${getTranslation(
          item.timeKey,
        )}</div><div class="flow-title">${getTranslation(
          item.titleKey,
        )}</div><div class="flow-desc">${getTranslation(
          item.descKey,
        )}</div></div></div>`,
    )
    .join("");
}

function renderLevelInfo() {
  const container = document.getElementById("level-cards");
  if (!container) return;
  const kanjiUnit = getTranslation("mjUnitKanji");
  const vocabUnit = getTranslation("mjUnitVocab");
  const minutesUnit = getTranslation("mjUnitMinutes");
  container.innerHTML = levelInfoData
    .map((item) => {
      const stats = [
        `~${item.statNums[0].toLocaleString("en-US")} ${kanjiUnit}`,
        `~${item.statNums[1].toLocaleString("en-US")} ${vocabUnit}`,
        `${item.statMinutes} ${minutesUnit}`,
        formatYen(JLPT_BASE_FEE_YEN),
      ];
      return `<div class="level-info-card"><div class="level-badge-lg ${item.level.toLowerCase()}">${
        item.level
      }</div><div class="level-detail"><div class="level-name">${
        item.name
      }</div><div class="level-desc">${getTranslation(
        item.descKey,
      )}</div><div class="level-stats">${stats
        .map((s) => `<span>${s}</span>`)
        .join("")}</div></div></div>`;
    })
    .join("");
}

// ==================== TAB ====================
function initTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabs.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document
        .querySelectorAll(".tab-panel")
        .forEach((p) => p.classList.remove("active"));
      const panel = document.getElementById(`tab-${target}`);
      panel.classList.add("active");
      localStorage.setItem("last_jlpt_tab", target);

      // Begitu tab dibuka, langsung tampilkan semua kartu di dalamnya.
      // Sebelumnya kartu-kartu ini menunggu di-scroll dulu baru muncul
      // (opacity: 0 dari initScroll), sehingga terasa seperti "cuma
      // sedikit yang muncul" saat baru pindah tab tanpa scroll.
      panel
        .querySelectorAll(
          ".schedule-card, .location-card, .level-info-card, .flow-item",
        )
        .forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        });
    });
  });
  const lastTab = localStorage.getItem("last_jlpt_tab");
  if (lastTab)
    document.querySelector(`.tab-btn[data-tab="${lastTab}"]`)?.click();
}

// ==================== CHECKLIST ====================
function initChecklist() {
  const checks = document.querySelectorAll(".check-item input");
  const fill = document.getElementById("progressFill");
  const text = document.getElementById("progressText");
  const total = checks.length;
  function update() {
    const checked = document.querySelectorAll(
      ".check-item input:checked",
    ).length;
    const pct = (checked / total) * 100;
    if (fill) fill.style.width = pct + "%";
    if (text)
      text.textContent = `${checked} / ${total} ${getTranslation(
        "mjPrepProgressReady",
      )}`;
    const state = {};
    checks.forEach((c, i) => (state[i] = c.checked));
    localStorage.setItem("jlpt_checklist", JSON.stringify(state));
  }
  const saved = localStorage.getItem("jlpt_checklist");
  if (saved) {
    const state = JSON.parse(saved);
    checks.forEach((c, i) => {
      if (state[i] !== undefined) c.checked = state[i];
    });
  }
  update();
  checks.forEach((c) => c.addEventListener("change", update));
}

// ==================== ADMIN CHECK ====================
let isAdmin = false;

async function checkIsAdmin(uid) {
  if (!uid) return false;
  try {
    const snap = await getDoc(doc(db, "admins", uid));
    return snap.exists();
  } catch (error) {
    // Bukan admin (atau memang belum ada dokumennya) — rules akan menolak
    // baca dokumen admin milik uid lain, jadi error di sini wajar untuk
    // user biasa.
    return false;
  }
}

// ==================== STATUS PEMBAYARAN ====================
function formatYen(n) {
  return "¥" + Number(n || 0).toLocaleString("en-US");
}

function getPaymentStatusBadge(order) {
  if (order.paymentStatus === "paid") {
    return '<span class="status-badge paid">✅ LUNAS — menunggu didaftarkan admin</span>';
  }
  if (order.paymentStatus === "registered") {
    return '<span class="status-badge paid">🎉 SUDAH DIDAFTARKAN di MyJLPT</span>';
  }
  if (order.paymentStatus === "cancelled") {
    return '<span class="status-badge error">❌ Dibatalkan</span>';
  }
  return `<span class="status-badge pending">⏳ Menunggu Transfer</span>
    <br><small class="status-detail">📌 Kode Pesanan: <strong>${order.paymentCode}</strong></small>`;
}

function paymentMethodLabel(method) {
  const labels = {
    bank_transfer: "🏦 Transfer Bank",
    qris: "📱 QRIS",
    paypay: "📲 PayPay",
    ewallet: "💳 E-Wallet",
  };
  return labels[method] || labels.bank_transfer;
}

function renderPaymentInstructions(order) {
  const method = order.paymentMethod || "bank_transfer";

  if (method === "qris") {
    if (!ADMIN_QRIS_INFO.configured) {
      return `<div class="bank-instructions bank-instructions--warning">
        ⚠️ Admin belum mengisi kode QRIS. Hubungi admin secara langsung untuk
        instruksi pembayaran kode pesanan <strong>${order.paymentCode}</strong>.
      </div>`;
    }
    return `<div class="bank-instructions">
      📱 Scan QRIS di bawah untuk bayar ke <strong>${escapeHtml(
        ADMIN_QRIS_INFO.merchantName,
      )}</strong><br>
      💴 Jumlah: <strong>${formatYen(order.totalFee)}</strong>
      ${
        ADMIN_QRIS_INFO.qrisImageUrl
          ? `<br><img src="${ADMIN_QRIS_INFO.qrisImageUrl}" alt="Kode QRIS" style="max-width:180px;border-radius:8px;margin-top:0.5rem;display:block" />`
          : ""
      }
      <br>📤 Sertakan kode pesanan <strong>${
        order.paymentCode
      }</strong> di catatan
      pembayaran (kalau ada kolomnya), lalu kirim bukti bayar ke admin.
    </div>`;
  }

  if (method === "paypay") {
    if (!ADMIN_PAYPAY_INFO.configured) {
      return `<div class="bank-instructions bank-instructions--warning">
        ⚠️ Admin belum mengisi kode QR PayPay. Hubungi admin secara langsung
        untuk instruksi pembayaran kode pesanan <strong>${order.paymentCode}</strong>.
      </div>`;
    }
    // Kalau qrImageUrl belum diisi, jangan suruh customer "scan" gambar yang
    // tidak ada — arahkan cari akun lewat nama alih-alih.
    const sendInstruction = ADMIN_PAYPAY_INFO.qrImageUrl
      ? `📲 Scan kode PayPay di bawah dari aplikasi PayPay kamu untuk kirim ke
      <strong>${escapeHtml(ADMIN_PAYPAY_INFO.accountName)}</strong>`
      : `📲 Buka aplikasi PayPay kamu, cari akun dengan nama
      <strong>${escapeHtml(
        ADMIN_PAYPAY_INFO.accountName,
      )}</strong> untuk kirim uang`;
    return `<div class="bank-instructions">
      ${sendInstruction}<br>
      💴 Jumlah: <strong>${formatYen(order.totalFee)}</strong>
      ${
        ADMIN_PAYPAY_INFO.qrImageUrl
          ? `<br><img src="${ADMIN_PAYPAY_INFO.qrImageUrl}" alt="Kode QR PayPay" style="max-width:180px;border-radius:8px;margin-top:0.5rem;display:block" />`
          : ""
      }
      <br>📤 Sertakan kode pesanan <strong>${
        order.paymentCode
      }</strong> di kolom
      pesan (kalau ada), lalu kirim tangkapan layar bukti bayar ke admin.
    </div>`;
  }

  if (method === "ewallet") {
    if (!ADMIN_EWALLET_INFO.configured) {
      return `<div class="bank-instructions bank-instructions--warning">
        ⚠️ Admin belum mengisi nomor e-wallet tujuan. Hubungi admin secara
        langsung untuk instruksi pembayaran kode pesanan <strong>${order.paymentCode}</strong>.
      </div>`;
    }
    return `<div class="bank-instructions">
      💳 ${escapeHtml(ADMIN_EWALLET_INFO.provider)}: <strong>${escapeHtml(
      ADMIN_EWALLET_INFO.number,
    )}</strong><br>
      📌 Atas Nama: <strong>${escapeHtml(
        ADMIN_EWALLET_INFO.accountHolder,
      )}</strong><br>
      💴 Jumlah: <strong>${formatYen(order.totalFee)}</strong><br>
      📤 Sertakan kode pesanan <strong>${order.paymentCode}</strong> di catatan
      transfer, lalu kirim bukti transfer ke admin.
    </div>`;
  }

  // default: bank_transfer
  if (!ADMIN_BANK_INFO.configured) {
    return `<div class="bank-instructions bank-instructions--warning">
      ⚠️ Admin belum mengisi rekening tujuan transfer. Hubungi admin secara
      langsung untuk instruksi pembayaran kode pesanan <strong>${order.paymentCode}</strong>.
    </div>`;
  }
  return `<div class="bank-instructions">
    🏦 Bank: <strong>${escapeHtml(ADMIN_BANK_INFO.bankName)}</strong><br>
    📌 No. Rekening: <strong>${escapeHtml(
      ADMIN_BANK_INFO.accountNumber,
    )}</strong><br>
    📌 Atas Nama: <strong>${escapeHtml(
      ADMIN_BANK_INFO.accountHolder,
    )}</strong><br>
    💴 Jumlah: <strong>${formatYen(order.totalFee)}</strong><br>
    📤 Sertakan kode pesanan <strong>${
      order.paymentCode
    }</strong> di berita transfer,
    lalu kirim bukti transfer ke admin.
  </div>`;
}

// ==================== FIRESTORE: PESANAN JLPT ====================
const ORDERS_COLLECTION = "jlptOrders";

function showNotif(msg, isErr = false) {
  const n = document.createElement("div");
  n.className = "toast-notification" + (isErr ? " error" : "");
  n.textContent = msg;
  document.body.appendChild(n);
  setTimeout(() => n.remove(), 3000);
}

function escapeHtml(t) {
  const d = document.createElement("div");
  d.textContent = t == null ? "" : String(t);
  return d.innerHTML;
}

function generatePaymentCode() {
  return (
    "JLPT-" + Date.now().toString().slice(-8) + Math.floor(Math.random() * 1000)
  );
}

function getExamDateByLevel(lvl) {
  const s = scheduleData.find((s) => s.level === lvl);
  return s ? s.date : "6-7 Desember 2026";
}

function updateFee() {
  const feeEl = document.getElementById("exam-fee");
  const serviceFeeEl = document.getElementById("service-fee");
  const totalEl = document.getElementById("total-fee");
  if (feeEl) feeEl.value = formatYen(JLPT_BASE_FEE_YEN);
  if (serviceFeeEl) serviceFeeEl.value = formatYen(SERVICE_FEE_YEN);
  if (totalEl) totalEl.value = formatYen(JLPT_BASE_FEE_YEN + SERVICE_FEE_YEN);
}

// -------- Render: Pesanan Saya (khusus milik user yang login) --------
async function renderMyOrders() {
  const container = document.getElementById("my-orders-list");
  if (!container) return;

  const user = auth.currentUser;
  if (!user) {
    container.innerHTML = `<div class="empty-message">${getTranslation(
      "mjMyOrdersLoginPrompt",
    )}</div>`;
    return;
  }

  try {
    const q = query(
      collection(db, ORDERS_COLLECTION),
      where("uid", "==", user.uid),
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      container.innerHTML =
        '<div class="empty-message">✨ Belum ada pesanan. Isi form di bawah untuk memesan.</div>';
      return;
    }
    const orders = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));

    container.innerHTML = orders
      .map(
        (order) => `
      <div class="registrant-item ${
        order.paymentStatus === "paid" || order.paymentStatus === "registered"
          ? "paid-item"
          : ""
      }">
        <div class="registrant-info">
          <div class="registrant-name">${escapeHtml(order.fullname)}</div>
          <div class="registrant-details">
            <span class="registrant-level ${(
              order.level || ""
            ).toLowerCase()}">${escapeHtml(order.level)}</span>
            <span class="registrant-location">📍 ${escapeHtml(
              order.examLocation,
            )}</span>
            <span class="registrant-method">${paymentMethodLabel(
              order.paymentMethod,
            )}</span>
          </div>
          <div class="registrant-payment-status">
            ${getPaymentStatusBadge(order)}
            ${
              order.paymentStatus === "pending"
                ? renderPaymentInstructions(order)
                : ""
            }
            ${
              order.paymentStatus === "pending"
                ? renderProofUploadBlock(order)
                : ""
            }
          </div>
        </div>
      </div>
    `,
      )
      .join("");

    // File input tidak bisa dipicu lewat atribut onchange inline dengan
    // aman (butuh akses ke objek File asli), jadi listener dipasang manual
    // di sini setelah HTML-nya ter-render.
    container.querySelectorAll(".proof-upload-input").forEach((input) => {
      input.addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        if (file) uploadProof(input.dataset.orderId, file, input);
      });
    });
  } catch (error) {
    console.error("Gagal memuat pesanan:", error);
    container.innerHTML =
      '<div class="empty-message">⚠️ Gagal memuat pesanan. Coba muat ulang halaman.</div>';
  }
}

const MAX_PROOF_SIZE_BYTES = 5 * 1024 * 1024; // samakan dengan storage.rules

function renderProofUploadBlock(order) {
  if (order.proofUrl) {
    return `<div class="proof-block proof-block--done">
      ✅ Bukti sudah diunggah, menunggu verifikasi admin.
      <a href="${order.proofUrl}" target="_blank" rel="noopener noreferrer">Lihat bukti yang diunggah →</a><br>
      <label class="proof-reupload-label">Salah unggah? Ganti file:
        <input type="file" class="proof-upload-input" accept="image/*" data-order-id="${order.id}" />
      </label>
    </div>`;
  }
  return `<div class="proof-block">
    <label class="proof-upload-label">
      📎 Unggah bukti transfer (foto/screenshot, maks 5MB)
      <input type="file" class="proof-upload-input" accept="image/*" data-order-id="${order.id}" />
    </label>
  </div>`;
}

async function uploadProof(orderId, file, inputEl) {
  if (!file.type.startsWith("image/")) {
    showNotif("❌ File harus berupa gambar (jpg/png/dll).", true);
    return;
  }
  if (file.size > MAX_PROOF_SIZE_BYTES) {
    showNotif("❌ Ukuran file maksimal 5MB.", true);
    return;
  }
  const user = auth.currentUser;
  if (!user) return;

  if (inputEl) inputEl.disabled = true;
  try {
    const path = `jlptProofs/${user.uid}/${orderId}/${Date.now()}-${file.name}`;
    const fileRef = ref(storage, path);
    await uploadBytes(fileRef, file);
    const url = await getDownloadURL(fileRef);

    await updateDoc(doc(db, ORDERS_COLLECTION, orderId), {
      proofUrl: url,
      proofUploadedAt: serverTimestamp(),
    });

    showNotif("✅ Bukti transfer berhasil diunggah!");
    renderMyOrders();
  } catch (error) {
    console.error("Gagal unggah bukti:", error);
    showNotif("❌ Gagal unggah bukti transfer. Coba lagi.", true);
    if (inputEl) inputEl.disabled = false;
  }
}

// -------- Render: Panel Admin (semua pesanan, hanya untuk admin) --------
async function renderAdminPanel() {
  const panel = document.getElementById("admin-panel");
  if (!panel || !isAdmin) return;
  panel.style.display = "";

  try {
    const q = query(
      collection(db, ORDERS_COLLECTION),
      orderBy("createdAt", "desc"),
    );
    const snap = await getDocs(q);
    const orders = snap.docs.map((d) => ({ id: d.id, ...d.data() }));

    const total = orders.length;
    const paid = orders.filter(
      (o) => o.paymentStatus === "paid" || o.paymentStatus === "registered",
    ).length;
    const pending = total - paid;
    const revenue = orders
      .filter(
        (o) => o.paymentStatus === "paid" || o.paymentStatus === "registered",
      )
      .reduce((sum, o) => sum + (o.totalFee || 0), 0);

    const totalEl = document.getElementById("stat-total");
    const paidEl = document.getElementById("stat-paid");
    const pendingEl = document.getElementById("stat-pending");
    const revenueEl = document.getElementById("stat-revenue");
    const totalRegEl = document.getElementById("total-registrants");
    if (totalEl) totalEl.textContent = total;
    if (paidEl) paidEl.textContent = paid;
    if (pendingEl) pendingEl.textContent = pending;
    if (revenueEl) revenueEl.textContent = formatYen(revenue);
    if (totalRegEl) totalRegEl.textContent = total;

    const listEl = document.getElementById("registrants-list");
    if (!listEl) return;
    if (orders.length === 0) {
      listEl.innerHTML =
        '<div class="empty-message">✨ Belum ada pendaftar.</div>';
      return;
    }
    listEl.innerHTML = orders
      .map(
        (order) => `
      <div class="registrant-item ${
        order.paymentStatus === "paid" || order.paymentStatus === "registered"
          ? "paid-item"
          : ""
      }">
        <div class="registrant-info">
          <div class="registrant-name">${escapeHtml(
            order.fullname,
          )} <small>(${escapeHtml(order.email)})</small></div>
          <div class="registrant-details">
            <span class="registrant-level ${(
              order.level || ""
            ).toLowerCase()}">${escapeHtml(order.level)}</span>
            <span class="registrant-location">📍 ${escapeHtml(
              order.examLocation,
            )}</span>
            <span class="registrant-date">📞 ${escapeHtml(order.phone)}</span>
            <span class="registrant-method">${paymentMethodLabel(
              order.paymentMethod,
            )}</span>
          </div>
          <div class="registrant-payment-status">${getPaymentStatusBadge(
            order,
          )}</div>
          <div class="registrant-proof">
            ${
              order.proofUrl
                ? `<a href="${order.proofUrl}" target="_blank" rel="noopener noreferrer" class="proof-view-link">🖼️ Lihat Bukti Transfer</a>`
                : `<span class="proof-missing">📎 Belum ada bukti diunggah</span>`
            }
          </div>
        </div>
        <div class="registrant-actions">
          ${
            order.paymentStatus === "pending"
              ? `<button class="btn-confirm-payment" onclick="window.confirmOrderPaid('${order.id}')">✅ Konfirmasi Bayar</button>`
              : ""
          }
          ${
            order.paymentStatus === "paid"
              ? `<button class="btn-confirm-payment" onclick="window.markOrderRegistered('${order.id}')">🎉 Tandai Sudah Didaftarkan</button>`
              : ""
          }
          <button class="btn-delete-order" onclick="window.deleteOrder('${
            order.id
          }')" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:8px 14px;font-weight:600;cursor:pointer;">🗑️ Hapus</button>
        </div>
      </div>
    `,
      )
      .join("");
  } catch (error) {
    console.error("Gagal memuat panel admin:", error);
  }
}

// -------- Aksi admin: ubah status pesanan --------
window.confirmOrderPaid = async function (orderId) {
  try {
    await updateDoc(doc(db, ORDERS_COLLECTION, orderId), {
      paymentStatus: "paid",
      paymentConfirmedAt: serverTimestamp(),
    });
    showNotif("✅ Pembayaran dikonfirmasi.");
    renderAdminPanel();
  } catch (error) {
    console.error("Gagal konfirmasi pembayaran:", error);
    showNotif("❌ Gagal konfirmasi pembayaran.", true);
  }
};

window.markOrderRegistered = async function (orderId) {
  try {
    await updateDoc(doc(db, ORDERS_COLLECTION, orderId), {
      paymentStatus: "registered",
      registeredAt: serverTimestamp(),
    });
    showNotif("🎉 Pesanan ditandai sudah didaftarkan.");
    renderAdminPanel();
  } catch (error) {
    console.error("Gagal update status:", error);
    showNotif("❌ Gagal update status.", true);
  }
};

// -------- Aksi admin: hapus data pendaftar --------
window.deleteOrder = async function (orderId) {
  const confirmed = confirm(
    "⚠️ Yakin ingin menghapus data pendaftar ini secara permanen?\n\nTindakan ini tidak bisa dibatalkan.",
  );
  if (!confirmed) return;

  try {
    await deleteDoc(doc(db, ORDERS_COLLECTION, orderId));
    showNotif("🗑️ Data pendaftar berhasil dihapus.");
    renderAdminPanel();
  } catch (error) {
    console.error("Gagal menghapus data pendaftar:", error);
    showNotif("❌ Gagal menghapus data pendaftar.", true);
  }
};

// -------- Submit form pesanan --------
async function submitReg(e) {
  e.preventDefault();

  const user = auth.currentUser;
  if (!user) {
    showNotif("🔐 Silakan login dulu untuk memesan jasa pendaftaran.", true);
    return;
  }

  const fullname = document.getElementById("fullname")?.value.trim();
  const japaneseName = document.getElementById("japanese-name")?.value.trim();
  const email = document.getElementById("email")?.value.trim();
  const phone = document.getElementById("phone")?.value.trim();
  const birthdate = document.getElementById("birthdate")?.value;
  const address = document.getElementById("address")?.value.trim();
  const level = document.getElementById("jlpt-level")?.value;
  const examLocation = document.getElementById("exam-location")?.value;
  const paymentMethod =
    document.querySelector('input[name="paymentMethod"]:checked')?.value ||
    "bank_transfer";
  const terms = document.getElementById("terms")?.checked;

  if (!fullname) return showNotif("❌ Nama lengkap harus diisi", true);
  if (!email) return showNotif("❌ Email harus diisi", true);
  if (!phone) return showNotif("❌ Nomor telepon harus diisi", true);
  if (!birthdate) return showNotif("❌ Tanggal lahir harus diisi", true);
  if (!address) return showNotif("❌ Alamat harus diisi", true);
  if (!level) return showNotif("❌ Level JLPT harus dipilih", true);
  if (!examLocation) return showNotif("❌ Lokasi ujian harus dipilih", true);
  if (!terms)
    return showNotif("❌ Anda harus menyetujui syarat dan ketentuan", true);

  const paymentCode = generatePaymentCode();
  const submitBtn = document.querySelector(
    '#jlpt-registration-form button[type="submit"]',
  );
  if (submitBtn) submitBtn.disabled = true;

  try {
    await addDoc(collection(db, ORDERS_COLLECTION), {
      uid: user.uid,
      fullname,
      japaneseName: japaneseName || null,
      email,
      phone,
      birthdate,
      address,
      level,
      examLocation,
      examDate: getExamDateByLevel(level),
      baseFee: JLPT_BASE_FEE_YEN,
      serviceFee: SERVICE_FEE_YEN,
      totalFee: JLPT_BASE_FEE_YEN + SERVICE_FEE_YEN,
      paymentMethod,
      paymentStatus: "pending",
      paymentCode,
      createdAt: serverTimestamp(),
      createdAtMs: Date.now(),
    });

    document.getElementById("jlpt-registration-form")?.reset();
    updateFee();
    showNotif(
      `✅ Pesanan tersimpan! Kode: ${paymentCode}. Cek instruksi transfer di "Pesanan Saya" di atas.`,
    );
    renderMyOrders();
    document
      .getElementById("my-orders-list")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    console.error("Gagal menyimpan pesanan:", error);
    showNotif("❌ Gagal menyimpan pesanan. Coba lagi.", true);
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

function resetForm() {
  if (confirm("Reset semua data form?")) {
    document.getElementById("jlpt-registration-form")?.reset();
    showNotif("🔄 Form telah direset");
  }
}

function initForm() {
  document
    .getElementById("jlpt-registration-form")
    ?.addEventListener("submit", submitReg);
  document.getElementById("reset-form")?.addEventListener("click", resetForm);
  document.getElementById("jlpt-level")?.addEventListener("change", updateFee);
  document
    .getElementById("scroll-to-service-form")
    ?.addEventListener("click", () => {
      document
        .getElementById("service-form-section")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  updateFee();

  onAuthStateChanged(auth, async (user) => {
    isAdmin = await checkIsAdmin(user?.uid);
    renderMyOrders();
    if (isAdmin) renderAdminPanel();
  });
}

// ==================== SCROLL REVEAL ====================
function initScroll() {
  const obs = new IntersectionObserver(
    (e) => {
      e.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  document
    .querySelectorAll(
      ".schedule-card, .location-card, .level-info-card, .flow-item",
    )
    .forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = "all 0.5s ease";
      obs.observe(el);
    });
}

// ==================== COUNTDOWN ====================
function initCountdown() {
  const div = document.createElement("div");
  div.className = "countdown-header";
  div.innerHTML = `<div class="countdown-container"><span class="countdown-label">🎌 次回試験まで ⏰</span><span id="countdown-timer" class="countdown-value">計算中...</span></div>`;
  const main = document.querySelector(".main-content");
  if (main && !document.getElementById("countdown-timer"))
    main.insertBefore(div, main.firstChild);
  const style = document.createElement("style");
  style.textContent = `.countdown-header{background:linear-gradient(135deg,rgba(247,37,133,0.15),rgba(114,9,183,0.1));border-radius:16px;padding:0.8rem 1rem;margin-bottom:1.25rem;text-align:center;border:1px solid var(--accent)}
  .countdown-container{display:flex;align-items:center;justify-content:center;gap:0.8rem;flex-wrap:wrap}
  .countdown-label{font-size:0.85rem;color:var(--accent3);font-weight:bold}
  .countdown-value{font-family:"Dela Gothic One",sans-serif;font-size:0.9rem;color:var(--yellow);background:rgba(0,0,0,0.3);padding:0.2rem 0.8rem;border-radius:20px}
  @media(max-width:480px){.countdown-container{flex-direction:column;gap:0.3rem}.countdown-value{font-size:0.8rem}}`;
  document.head.appendChild(style);
  function update() {
    const target = new Date(2026, 11, 6);
    const now = new Date();
    const diff = target - now;
    if (diff > 0) {
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      const timer = document.getElementById("countdown-timer");
      if (timer)
        timer.textContent = `${days} hari ${hours} jam ${mins} menit ${secs} detik`;
    }
  }
  update();
  setInterval(update, 1000);
}

// ==================== TOOLTIP ====================
function initTooltips() {
  document.querySelectorAll(".level-badge, .level-badge-lg").forEach((b) => {
    const lvl = b.textContent.trim();
    const tips = {
      N1: "マスター (Mahir)",
      N2: "アッパー中級",
      N3: "中級",
      N4: "初中級",
      N5: "初級",
    };
    b.setAttribute("data-tooltip", tips[lvl] || "JLPT");
  });
}

// ==================== KEYBOARD ====================
function initKeyboard() {
  document.addEventListener("keydown", (e) => {
    if (e.altKey) {
      const tabs = ["schedule", "location", "prep", "flow", "info", "register"];
      const num = parseInt(e.key);
      if (num >= 1 && num <= 6) {
        e.preventDefault();
        document
          .querySelector(`.tab-btn[data-tab="${tabs[num - 1]}"]`)
          ?.click();
      }
    }
  });
}

// ==================== INIT ====================
function init() {
  applyTranslations();
  renderSchedule();
  renderLocation();
  renderFlow();
  renderLevelInfo();
  initScroll();
  initTabs();
  initChecklist();
  initForm();
  initCountdown();
  initTooltips();
  initKeyboard();
}

if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", init);
else init();
