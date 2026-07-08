/* ═══════════════════════════════════════════════════════════════════════════
   MJLPT.JS — My JLPT Page (Dengan Sistem Konfirmasi Pembayaran Manual)
   ═══════════════════════════════════════════════════════════════════════════ */

// ==================== DATA ====================
const scheduleData = [
  {
    level: "N1",
    date: "7 Desember 2026 (Minggu)",
    time: "13:30 – 16:40",
    deadline: "15 September 2026",
    fee: "¥7,700",
  },
  {
    level: "N2",
    date: "7 Desember 2026 (Minggu)",
    time: "09:00 – 12:10",
    deadline: "15 September 2026",
    fee: "¥7,700",
  },
  {
    level: "N3",
    date: "6 Desember 2026 (Sabtu)",
    time: "13:30 – 16:10",
    deadline: "15 September 2026",
    fee: "¥7,700",
  },
  {
    level: "N4",
    date: "6 Desember 2026 (Sabtu)",
    time: "09:00 – 11:40",
    deadline: "15 September 2026",
    fee: "¥7,700",
  },
  {
    level: "N5",
    date: "6 Desember 2026 (Sabtu)",
    time: "09:00 – 10:50",
    deadline: "15 September 2026",
    fee: "¥7,700",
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
    time: "30 menit sebelum",
    title: "Datang ke Lokasi Ujian",
    desc: "Tiba di gedung ujian minimal 30 menit sebelum waktu ujian dimulai.",
  },
  {
    time: "15 menit sebelum",
    title: "Masuk Ruang Ujian",
    desc: "Masuk ke ruangan sesuai kartu peserta. Tas diletakkan di depan ruangan.",
  },
  {
    time: "5 menit sebelum",
    title: "Pemeriksaan Identitas",
    desc: "Pengawas memeriksa kartu peserta (受験票) dan identitas.",
  },
  {
    time: "Sesi 1",
    title: "言語知識 (Kosakata & Tata Bahasa)",
    desc: "Ujian bagian Kosakata, Kanji, dan Tata Bahasa.",
  },
  {
    time: "Istirahat",
    title: "Jeda Antar Sesi (15-20 menit)",
    desc: "Boleh ke toilet, makan snack ringan.",
  },
  {
    time: "Sesi 2",
    title: "読解 & 聴解 (Membaca & Mendengar)",
    desc: "Ujian bagian Membaca (Dokkai) dan Mendengar (Choukai).",
  },
  {
    time: "Selesai",
    title: "Ujian Selesai",
    desc: "Kumpulkan lembar jawaban. Hasil diumumkan 2 bulan kemudian.",
  },
];

const levelInfoData = [
  {
    level: "N1",
    name: "N1 — マスター",
    desc: "Mampu memahami bahasa Jepang kompleks dalam berbagai situasi.",
    stats: ["~2,000 kanji", "~10,000 kosakata", "180 menit", "¥7,700"],
  },
  {
    level: "N2",
    name: "N2 — アッパー中級",
    desc: "Mampu memahami bahasa Jepang dalam situasi sehari-hari.",
    stats: ["~1,000 kanji", "~6,000 kosakata", "155 menit", "¥7,700"],
  },
  {
    level: "N3",
    name: "N3 — 中級",
    desc: "Dapat memahami bahasa Jepang dalam situasi kehidupan sehari-hari.",
    stats: ["~650 kanji", "~3,750 kosakata", "140 menit", "¥7,700"],
  },
  {
    level: "N4",
    name: "N4 — 初中級",
    desc: "Dapat memahami bahasa Jepang dasar.",
    stats: ["~300 kanji", "~1,500 kosakata", "125 menit", "¥7,700"],
  },
  {
    level: "N5",
    name: "N5 — 初級",
    desc: "Dapat memahami bahasa Jepang dasar. Level paling awal.",
    stats: ["~100 kanji", "~800 kosakata", "105 menit", "¥7,700"],
  },
];

// ==================== RENDER ====================
function renderSchedule() {
  const container = document.getElementById("schedule-grid");
  if (!container) return;
  container.innerHTML = scheduleData
    .map(
      (item) => `
    <div class="schedule-card" data-level="${item.level}">
      <div class="level-badge ${item.level.toLowerCase()}">${item.level}</div>
      <div class="schedule-info">
        <div class="info-row"><span class="info-icon">📅</span><div><div class="info-label">Tanggal Ujian</div><div class="info-value">${item.date}</div></div></div>
        <div class="info-row"><span class="info-icon">🕙</span><div><div class="info-label">Waktu Ujian</div><div class="info-value">${item.time}</div></div></div>
        <div class="info-row"><span class="info-icon">💰</span><div><div class="info-label">Biaya</div><div class="info-value">${item.fee}</div></div></div>
        <div class="info-row"><span class="info-icon">⏰</span><div><div class="info-label">Batas Pendaftaran</div><div class="info-value">${item.deadline}</div></div></div>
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
  let html = "";
  for (const [area, locations] of Object.entries(areas)) {
    html += `<div class="area-group"><div class="area-title">📍 ${area}地方</div>`;
    locations.forEach((item) => {
      html += `<div class="location-card"><div class="location-top"><div class="city-badge">🎌 ${item.city}</div><div class="capacity-badge">👥 ${item.capacity} peserta</div></div>
        <div class="location-detail"><div class="loc-name">${item.name}</div><div class="loc-jp">${item.jp}</div>
        <a href="${item.maps}" target="_blank" class="maps-btn">🗺️ Buka Maps →</a></div></div>`;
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
        `<div class="flow-item"><div class="flow-num">${i + 1}</div><div class="flow-body"><div class="flow-time">⏰ ${item.time}</div><div class="flow-title">${item.title}</div><div class="flow-desc">${item.desc}</div></div></div>`,
    )
    .join("");
}

function renderLevelInfo() {
  const container = document.getElementById("level-cards");
  if (!container) return;
  container.innerHTML = levelInfoData
    .map(
      (item) =>
        `<div class="level-info-card"><div class="level-badge-lg ${item.level.toLowerCase()}">${item.level}</div><div class="level-detail"><div class="level-name">${item.name}</div><div class="level-desc">${item.desc}</div><div class="level-stats">${item.stats.map((s) => `<span>${s}</span>`).join("")}</div></div></div>`,
    )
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
      document.getElementById(`tab-${target}`).classList.add("active");
      localStorage.setItem("last_jlpt_tab", target);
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
    if (text) text.textContent = `${checked} / ${total} siap`;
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

// ==================== STATUS PEMBAYARAN ====================
function getPaymentStatus(paymentMethod, paymentStatus, paymentCode = null) {
  if (paymentStatus === "paid") {
    return '<span class="status-badge paid">✅ LUNAS</span><br><small class="status-detail">✓ Pembayaran telah dikonfirmasi</small>';
  }

  const code = paymentCode || "JLPT-" + Math.floor(Math.random() * 1000000);

  const statuses = {
    konbini: `<span class="status-badge pending">⏳ Menunggu Pembayaran Konbini</span>
                <br><small class="status-detail">🏪 Kode Pembayaran: <strong>${code}</strong><br>
                📌 Bayar di Lawson/FamilyMart/7-Eleven<br>
                💴 Jumlah: ¥7,700 + ¥330<br>
                ⏰ Batas: 3 hari</small>`,
    credit_card: `<span class="status-badge pending">💳 Menunggu Verifikasi Kartu Kredit</span>
                    <br><small class="status-detail">🔒 Pembayaran akan diproses otomatis<br>
                    📧 Cek email untuk konfirmasi</small>`,
    bank_transfer: `<span class="status-badge pending">🏦 Menunggu Transfer Bank</span>
                      <br><small class="status-detail">🏦 Rekening: Japan Post Bank<br>
                      📌 No. Rekening: <strong>12345-67890</strong><br>
                      📌 Nama: JLPT Application<br>
                      💴 Jumlah: ¥7,700 + biaya transfer<br>
                      ⏰ Konfirmasi: 2-3 hari<br>
                      📤 Kirim bukti transfer ke admin</small>`,
  };
  return (
    statuses[paymentMethod] ||
    '<span class="status-badge pending">⏳ Menunggu Pembayaran</span>'
  );
}

// ==================== REGISTRATION ====================
const REG_KEY = "jlpt_registrations";

function getRegs() {
  const s = localStorage.getItem(REG_KEY);
  return s ? JSON.parse(s) : [];
}
function saveRegs(regs) {
  localStorage.setItem(REG_KEY, JSON.stringify(regs));
  updateRegList();
  updateTotal();
  updateStats();
}

function showNotif(msg, isErr = false) {
  const n = document.createElement("div");
  n.className = "toast-notification" + (isErr ? " error" : "");
  n.textContent = msg;
  document.body.appendChild(n);
  setTimeout(() => n.remove(), 3000);
}

// Update statistik dashboard
function updateStats() {
  const regs = getRegs();
  const total = regs.length;
  const paid = regs.filter((r) => r.paymentStatus === "paid").length;
  const pending = total - paid;

  const totalEl = document.getElementById("stat-total");
  const paidEl = document.getElementById("stat-paid");
  const pendingEl = document.getElementById("stat-pending");
  const revenueEl = document.getElementById("stat-revenue");

  if (totalEl) totalEl.textContent = total;
  if (paidEl) paidEl.textContent = paid;
  if (pendingEl) pendingEl.textContent = pending;
  if (revenueEl) revenueEl.textContent = "¥" + (paid * 7700).toLocaleString();
}

function updateRegList() {
  const regs = getRegs();
  const container = document.getElementById("registrants-list");
  if (!container) return;
  if (regs.length === 0) {
    container.innerHTML =
      '<div class="empty-message">✨ Belum ada pendaftar. Silakan daftar di atas.</div>';
    return;
  }
  container.innerHTML = regs
    .map(
      (reg, i) => `
    <div class="registrant-item ${reg.paymentStatus === "paid" ? "paid-item" : ""}">
      <div class="registrant-info">
        <div class="registrant-name">${escapeHtml(reg.fullname)}</div>
        <div class="registrant-details">
          <span class="registrant-level ${reg.level.toLowerCase()}">${reg.level}</span>
          <span class="registrant-location">📍 ${reg.location}</span>
          <span class="registrant-date">📅 ${reg.registrationDate}</span>
        </div>
        <div class="registrant-payment-status">
          ${getPaymentStatus(reg.paymentMethod, reg.paymentStatus, reg.paymentCode)}
        </div>
      </div>
      <div class="registrant-actions">
        ${
          reg.paymentStatus !== "paid"
            ? `
          <button class="btn-confirm-payment" onclick="confirmPayment(${i})">✅ Konfirmasi Bayar</button>
          <button class="btn-edit-payment" onclick="editPaymentCode(${i})">✏️ Edit Kode</button>
        `
            : ""
        }
        <button class="delete-registrant" onclick="deleteReg(${i})">🗑️ Hapus</button>
      </div>
    </div>
  `,
    )
    .join("");
}

// Konfirmasi pembayaran
window.confirmPayment = function (index) {
  const regs = getRegs();
  if (regs[index]) {
    regs[index].paymentStatus = "paid";
    regs[index].paymentConfirmedDate = new Date().toLocaleDateString("id-ID");
    saveRegs(regs);
    showNotif(
      `✅ Pembayaran ${regs[index].fullname} telah dikonfirmasi LUNAS! Tiket ujian akan dikirim ke email.`,
    );
  }
};

// Edit kode pembayaran
window.editPaymentCode = function (index) {
  const regs = getRegs();
  if (regs[index]) {
    const newCode = prompt(
      "Masukkan kode pembayaran baru:",
      regs[index].paymentCode || "JLPT-",
    );
    if (newCode) {
      regs[index].paymentCode = newCode;
      saveRegs(regs);
      showNotif(
        `✅ Kode pembayaran untuk ${regs[index].fullname} telah diubah`,
      );
    }
  }
};

// Konfirmasi massal (semua pending menjadi paid)
window.confirmAllPayments = function () {
  const regs = getRegs();
  let changed = 0;
  regs.forEach((reg) => {
    if (reg.paymentStatus !== "paid") {
      reg.paymentStatus = "paid";
      reg.paymentConfirmedDate = new Date().toLocaleDateString("id-ID");
      changed++;
    }
  });
  if (changed > 0) {
    saveRegs(regs);
    showNotif(`✅ ${changed} pendaftar telah dikonfirmasi lunas!`);
  } else {
    showNotif("ℹ️ Tidak ada pendaftar yang perlu dikonfirmasi");
  }
};

function updateTotal() {
  const t = document.getElementById("total-registrants");
  if (t) t.textContent = getRegs().length;
}

window.deleteReg = function (i) {
  const regs = getRegs();
  if (regs[i]) {
    const nama = regs[i].fullname;
    regs.splice(i, 1);
    saveRegs(regs);
    showNotif(`✅ ${nama} dihapus`);
  }
};

function clearAll() {
  if (
    confirm(
      "⚠️ Hapus SEMUA data pendaftar? Tindakan ini tidak dapat dibatalkan.",
    )
  ) {
    saveRegs([]);
    showNotif("🗑️ Semua data dihapus");
  }
}

function escapeHtml(t) {
  const d = document.createElement("div");
  d.textContent = t;
  return d.innerHTML;
}

function getExamDateByLevel(lvl) {
  const s = scheduleData.find((s) => s.level === lvl);
  return s ? s.date : "6-7 Desember 2026";
}

function updateFee() {
  const fee = document.getElementById("exam-fee");
  if (fee) fee.value = "¥7,700";
}

function generatePaymentCode() {
  return (
    "JLPT-" + Date.now().toString().slice(-8) + Math.floor(Math.random() * 1000)
  );
}

function submitReg(e) {
  e.preventDefault();
  const fullname = document.getElementById("fullname")?.value.trim();
  const email = document.getElementById("email")?.value.trim();
  const phone = document.getElementById("phone")?.value.trim();
  const birthdate = document.getElementById("birthdate")?.value;
  const address = document.getElementById("address")?.value.trim();
  const level = document.getElementById("jlpt-level")?.value;
  const location = document.getElementById("exam-location")?.value;
  const terms = document.getElementById("terms")?.checked;
  const payment =
    document.querySelector('input[name="payment"]:checked')?.value ||
    "credit_card";

  if (!fullname) {
    showNotif("❌ Nama lengkap harus diisi", true);
    return;
  }
  if (!email) {
    showNotif("❌ Email harus diisi", true);
    return;
  }
  if (!phone) {
    showNotif("❌ Nomor telepon harus diisi", true);
    return;
  }
  if (!birthdate) {
    showNotif("❌ Tanggal lahir harus diisi", true);
    return;
  }
  if (!address) {
    showNotif("❌ Alamat harus diisi", true);
    return;
  }
  if (!level) {
    showNotif("❌ Level JLPT harus dipilih", true);
    return;
  }
  if (!location) {
    showNotif("❌ Lokasi ujian harus dipilih", true);
    return;
  }
  if (!terms) {
    showNotif("❌ Anda harus menyetujui syarat dan ketentuan", true);
    return;
  }

  const regs = getRegs();
  const paymentCode = generatePaymentCode();

  regs.push({
    id: Date.now(),
    fullname,
    email,
    phone,
    birthdate,
    address,
    level,
    location,
    paymentMethod: payment,
    paymentStatus: "pending",
    paymentCode: paymentCode,
    examDate: getExamDateByLevel(level),
    fee: "¥7,700",
    registrationDate: new Date().toLocaleDateString("id-ID"),
    registrationTime: new Date().toLocaleTimeString("id-ID"),
  });
  saveRegs(regs);
  document.getElementById("jlpt-registration-form")?.reset();
  document.getElementById("terms").checked = false;

  let payMsg = "";
  if (payment === "konbini")
    payMsg = `\n\n📌 KODE PEMBAYARAN KONBINI: ${paymentCode}\n🏪 Bayar di Lawson/FamilyMart/7-Eleven dalam 3 hari!`;
  else if (payment === "bank_transfer")
    payMsg = `\n\n🏦 REKENING TUJUAN:\nJapan Post Bank\nNo. Rekening: 12345-67890\nNama: JLPT Application\nJumlah: ¥7,700 + biaya transfer`;
  else
    payMsg = `\n\n💳 Pembayaran akan diproses otomatis melalui kartu kredit. Cek email untuk konfirmasi.`;

  showNotif(`✅ Pendaftaran BERHASIL! ${fullname} (${level})${payMsg}`);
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
  document
    .getElementById("clear-all-data")
    ?.addEventListener("click", clearAll);
  document.getElementById("jlpt-level")?.addEventListener("change", updateFee);
  document
    .getElementById("confirm-all-payments")
    ?.addEventListener("click", confirmAllPayments);
  updateRegList();
  updateTotal();
  updateStats();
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
  renderSchedule();
  renderLocation();
  renderFlow();
  renderLevelInfo();
  initTabs();
  initChecklist();
  initForm();
  initScroll();
  initCountdown();
  initTooltips();
  initKeyboard();
}

if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", init);
else init();
