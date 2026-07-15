/**
 * functions/index.js — Nihongo Master Premium (Google Play Billing)
 * ====================================================================
 * ⚠️ FILE INI DITULIS ULANG DARI NOL oleh Claude, karena kode aslinya
 * hilang (tertimpa file lain) dan tidak ada backup/history Git.
 * SEBELUM DIPAKAI UNTUK USER SUNGGUHAN, WAJIB:
 *   1. Baca ulang seluruh logic di bawah ini baris per baris.
 *   2. Test penuh alur: beli → cek isPremium jadi true → batalkan dari
 *      Play Store → tunggu RTDN → cek isPremium balik false.
 *   3. Cocokkan lagi PRODUCT_ID & BASE_PLAN_ID dengan yang ada di Play
 *      Console (Monetize > Products > Subscriptions).
 * Ini kode yang menangani verifikasi pembayaran asli — jangan langsung
 * percaya 100% tanpa ditest.
 * ====================================================================
 */

import { onCall, HttpsError } from "firebase-functions/v2/https";
import { onSchedule } from "firebase-functions/v2/scheduler";
import { onMessagePublished } from "firebase-functions/v2/pubsub";
import { onDocumentWritten } from "firebase-functions/v2/firestore";
import { logger } from "firebase-functions/v2";
import { initializeApp } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";
import { GoogleAuth } from "google-auth-library";
import { google } from "googleapis";

initializeApp();
const db = getFirestore();
const auth = getAuth();

// ==================== KONFIGURASI ====================
// HARUS SAMA PERSIS dengan Play Console (Monetize > Products > Subscriptions)
// dan dengan SUBSCRIPTION_PRODUCT_ID / BASE_PLAN_BY_UI_VALUE di upgrade.js
// (lihat README-DEPLOY.md). Cek ulang sebelum deploy.
const PACKAGE_NAME = "com.nihongomaster.app"; // dari capacitor.config.json
const SUBSCRIPTION_PRODUCT_ID = "premium_subscription";
const VALID_BASE_PLAN_IDS = ["monthly-plan", "yearly-plan"];

// Topic Pub/Sub yang didaftarkan sebagai Real-time Developer Notifications
// (RTDN) di Play Console > Monetize > Monetization setup.
const RTDN_TOPIC = "play-rtdn-notifications";

// Status subscriptionState dari Google Play yang MASIH dianggap Premium
// aktif (termasuk grace period, supaya user tidak langsung ke-cut akses
// saat pembayaran gagal tapi masih dalam masa tenggang).
const ACTIVE_STATES = new Set([
  "SUBSCRIPTION_STATE_ACTIVE",
  "SUBSCRIPTION_STATE_IN_GRACE_PERIOD",
  "SUBSCRIPTION_STATE_CANCELED", // batal tapi belum lewat premiumExpiry
]);

// Google Play RTDN notificationType (lihat dokumentasi RTDN Google Play).
const RTDN_TYPE = {
  SUBSCRIPTION_RECOVERED: 1,
  SUBSCRIPTION_RENEWED: 2,
  SUBSCRIPTION_CANCELED: 3,
  SUBSCRIPTION_PURCHASED: 4,
  SUBSCRIPTION_ON_HOLD: 5,
  SUBSCRIPTION_IN_GRACE_PERIOD: 6,
  SUBSCRIPTION_RESTARTED: 7,
  SUBSCRIPTION_PRICE_CHANGE_CONFIRMED: 8,
  SUBSCRIPTION_DEFERRED: 9,
  SUBSCRIPTION_PAUSED: 10,
  SUBSCRIPTION_PAUSE_SCHEDULE_CHANGED: 11,
  SUBSCRIPTION_REVOKED: 12,
  SUBSCRIPTION_EXPIRED: 13,
};

// ==================== GOOGLE PLAY API CLIENT ====================
// Memakai Application Default Credentials milik service account bawaan
// Cloud Functions (<project-id>@appspot.gserviceaccount.com). Service
// account ini HARUS sudah diberi akses "View app information" + "Manage
// orders and subscriptions" di Play Console > Setup > API access
// (lihat README-DEPLOY.md langkah 3). Tidak perlu key file terpisah.
let androidPublisherClient = null;
async function getAndroidPublisher() {
  if (androidPublisherClient) return androidPublisherClient;
  const auth = new GoogleAuth({
    scopes: ["https://www.googleapis.com/auth/androidpublisher"],
  });
  const authClient = await auth.getClient();
  androidPublisherClient = google.androidpublisher({
    version: "v3",
    auth: authClient,
  });
  return androidPublisherClient;
}

/**
 * Mengambil detail subscription terbaru dari Play Developer API
 * (subscriptionsv2.get — API modern, menggantikan purchases.subscriptions
 * yang lama). Mengembalikan info yang sudah disederhanakan untuk dipakai
 * di seluruh function di file ini.
 */
async function fetchSubscriptionState(purchaseToken) {
  const androidpublisher = await getAndroidPublisher();

  const res = await androidpublisher.purchases.subscriptionsv2.get({
    packageName: PACKAGE_NAME,
    token: purchaseToken,
  });

  const data = res.data;
  const subscriptionState = data.subscriptionState; // mis. SUBSCRIPTION_STATE_ACTIVE
  const lineItem = data.lineItems?.[0];

  const basePlanId = lineItem?.offerDetails?.basePlanId ?? null;
  const productId = lineItem?.productId ?? null;
  const expiryTime = lineItem?.expiryTime
    ? new Date(lineItem.expiryTime)
    : null;

  return {
    raw: data,
    subscriptionState,
    basePlanId,
    productId,
    expiryTime,
    isActive: ACTIVE_STATES.has(subscriptionState),
    // Dipakai untuk acknowledge — hanya field acknowledgementState yang
    // tersedia di subscriptionsv2 (0 = belum, 1 = sudah).
    acknowledgementState: lineItem?.autoRenewingPlan
      ? data.acknowledgementState
      : data.acknowledgementState,
  };
}

/**
 * Acknowledge pembelian ke Google Play (WAJIB dilakukan dalam 3 hari
 * setelah pembelian pertama, kalau tidak Google akan otomatis refund).
 * Acknowledge masih memakai endpoint API v3 versi "lama"
 * (purchases.subscriptions.acknowledge) — subscriptionsv2 belum punya
 * endpoint acknowledge sendiri per dokumentasi Google saat ini.
 */
async function acknowledgePurchase(purchaseToken) {
  const androidpublisher = await getAndroidPublisher();
  try {
    await androidpublisher.purchases.subscriptions.acknowledge({
      packageName: PACKAGE_NAME,
      subscriptionId: SUBSCRIPTION_PRODUCT_ID,
      token: purchaseToken,
      requestBody: {},
    });
  } catch (error) {
    // Kalau sudah pernah di-acknowledge sebelumnya, Google akan balas
    // error — itu bukan masalah, jadi cukup dicatat saja, tidak perlu
    // menggagalkan seluruh proses verifikasi.
    logger.warn("Acknowledge gagal (mungkin sudah pernah ack):", error.message);
  }
}

/**
 * Menulis status premium ke dokumen users/{uid} lewat Admin SDK — ini
 * SATU-SATUNYA jalur yang boleh mengubah field premium, karena
 * firestore.rules mengunci field ini dari client (lihat lockedPremiumFields()
 * di firestore.rules). Admin SDK otomatis bypass Security Rules.
 */
async function applyPremiumStatus(uid, subState) {
  const isPremium = subState.isActive;
  await db.doc(`users/${uid}`).set(
    {
      isPremium,
      premiumExpiry: subState.expiryTime
        ? subState.expiryTime.toISOString()
        : null,
      googlePlayPurchaseToken: subState.purchaseToken ?? FieldValue.delete(),
      googlePlayProductId: subState.productId ?? null,
      googlePlayBasePlanId: subState.basePlanId ?? null,
      googlePlaySubscriptionState: subState.subscriptionState ?? null,
    },
    { merge: true },
  );
}

/**
 * Menambahkan satu baris riwayat pembayaran di users/{uid}/payments —
 * dibaca oleh riwayat.js di client (read-only dari client, lihat
 * firestore.rules: match /payments/{paymentId} { allow write: if false }).
 */
async function recordPaymentHistory(uid, entry) {
  await db.collection(`users/${uid}/payments`).add({
    paidAt: FieldValue.serverTimestamp(),
    ...entry,
  });
}

// ==================== 1. verifyGooglePlayPurchase ====================
/**
 * Dipanggil client (firebase.config.js -> verifyGooglePlayPurchase) tepat
 * setelah NativePurchases.purchaseProduct() sukses. purchaseToken dari
 * client TIDAK PERNAH dipercaya mentah-mentah — di sini kita verifikasi
 * dulu ke Play Developer API sebelum mengaktifkan Premium.
 */
export const verifyGooglePlayPurchase = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError(
      "unauthenticated",
      "Harus login untuk verifikasi pembelian.",
    );
  }
  const uid = request.auth.uid;
  const purchaseToken = request.data?.purchaseToken;

  if (!purchaseToken || typeof purchaseToken !== "string") {
    throw new HttpsError("invalid-argument", "purchaseToken tidak valid.");
  }

  let subState;
  try {
    subState = await fetchSubscriptionState(purchaseToken);
  } catch (error) {
    logger.error("Gagal verifikasi ke Play Developer API:", error);
    throw new HttpsError(
      "internal",
      "Gagal memverifikasi pembelian ke Google Play.",
    );
  }

  if (!subState.productId || subState.productId !== SUBSCRIPTION_PRODUCT_ID) {
    throw new HttpsError(
      "failed-precondition",
      "Produk yang dibeli tidak dikenali.",
    );
  }
  if (!VALID_BASE_PLAN_IDS.includes(subState.basePlanId)) {
    logger.warn("Base plan tidak dikenali:", subState.basePlanId);
  }

  subState.purchaseToken = purchaseToken;
  await applyPremiumStatus(uid, subState);
  await acknowledgePurchase(purchaseToken);

  await recordPaymentHistory(uid, {
    type: "purchase",
    productId: subState.productId,
    basePlanId: subState.basePlanId,
    subscriptionState: subState.subscriptionState,
    expiryTime: subState.expiryTime ? subState.expiryTime.toISOString() : null,
  });

  return {
    isPremium: subState.isActive,
    premiumExpiry: subState.expiryTime
      ? subState.expiryTime.toISOString()
      : null,
  };
});

// ==================== 2. checkPremiumStatus ====================
/**
 * Dipanggil premium-guard.js setiap kali user membuka halaman premium.
 * Selalu verifikasi LIVE ke Play Developer API (bukan cuma baca cache
 * Firestore) supaya refund/pembatalan/perpanjangan langsung ketahuan.
 */
export const checkPremiumStatus = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Harus login.");
  }
  const uid = request.auth.uid;

  const userSnap = await db.doc(`users/${uid}`).get();
  const userData = userSnap.data();
  const purchaseToken = userData?.googlePlayPurchaseToken;

  if (!purchaseToken) {
    // Belum pernah beli sama sekali.
    return { isPremium: false, premiumExpiry: null };
  }

  let subState;
  try {
    subState = await fetchSubscriptionState(purchaseToken);
  } catch (error) {
    // Kalau token sudah tidak valid lagi di sisi Google (mis. akun Play
    // dihapus), anggap saja tidak premium daripada melempar error ke user.
    logger.error("checkPremiumStatus: gagal fetch dari Play API:", error);
    return { isPremium: false, premiumExpiry: null };
  }

  subState.purchaseToken = purchaseToken;
  await applyPremiumStatus(uid, subState);

  return {
    isPremium: subState.isActive,
    premiumExpiry: subState.expiryTime
      ? subState.expiryTime.toISOString()
      : null,
  };
});

// ==================== 3. playRtdnHandler ====================
/**
 * Dipicu otomatis oleh Pub/Sub setiap kali ada event dari Google Play
 * (perpanjangan, pembatalan, refund, grace period, dst) lewat Real-time
 * Developer Notifications. Topic Pub/Sub "play-rtdn-notifications"
 * otomatis dibuat oleh Firebase saat function ini pertama kali dideploy.
 */
export const playRtdnHandler = onMessagePublished(RTDN_TOPIC, async (event) => {
  const payload = event.data.message.json;
  const subNotif = payload?.subscriptionNotification;

  if (!subNotif) {
    // Bisa jadi ini test notification tanpa purchaseToken asli — itu wajar,
    // cukup dicatat saja.
    logger.info(
      "RTDN diterima tanpa subscriptionNotification (mungkin test):",
      payload,
    );
    return;
  }

  const { notificationType, purchaseToken } = subNotif;
  logger.info("RTDN diterima:", { notificationType, purchaseToken });

  // Cari user pemilik purchaseToken ini.
  const usersSnap = await db
    .collection("users")
    .where("googlePlayPurchaseToken", "==", purchaseToken)
    .limit(1)
    .get();

  if (usersSnap.empty) {
    logger.warn(
      "RTDN: tidak ditemukan user dengan purchaseToken ini.",
      purchaseToken,
    );
    return;
  }
  const uid = usersSnap.docs[0].id;

  let subState;
  try {
    subState = await fetchSubscriptionState(purchaseToken);
  } catch (error) {
    logger.error("RTDN: gagal fetch status terbaru dari Play API:", error);
    return;
  }
  subState.purchaseToken = purchaseToken;

  await applyPremiumStatus(uid, subState);

  const typeLabel =
    Object.keys(RTDN_TYPE).find((key) => RTDN_TYPE[key] === notificationType) ??
    `unknown(${notificationType})`;

  await recordPaymentHistory(uid, {
    type: "rtdn",
    rtdnType: typeLabel,
    productId: subState.productId,
    basePlanId: subState.basePlanId,
    subscriptionState: subState.subscriptionState,
    expiryTime: subState.expiryTime ? subState.expiryTime.toISOString() : null,
  });
});

// ==================== 4. dailyPremiumExpiryCheck ====================
/**
 * Jaring pengaman harian: kalau karena suatu alasan RTDN gagal terkirim
 * (mis. Pub/Sub down sesaat), function ini memastikan user yang
 * premiumExpiry-nya sudah lewat tetap di-downgrade jadi isPremium: false.
 */
export const dailyPremiumExpiryCheck = onSchedule(
  "every day 03:00",
  async () => {
    const nowIso = new Date().toISOString();

    const expiredSnap = await db
      .collection("users")
      .where("isPremium", "==", true)
      .where("premiumExpiry", "<", nowIso)
      .get();

    if (expiredSnap.empty) {
      logger.info("dailyPremiumExpiryCheck: tidak ada user yang expired.");
      return;
    }

    const batch = db.batch();
    expiredSnap.docs.forEach((docSnap) => {
      batch.set(docSnap.ref, { isPremium: false }, { merge: true });
    });
    await batch.commit();

    logger.info(
      `dailyPremiumExpiryCheck: ${expiredSnap.size} user di-downgrade.`,
    );
  },
);

// ==================== 5. syncAdminPremiumClaim ====================
/**
 * Menyinkronkan custom claim Firebase Auth "admin" dengan collection
 * Firestore admins/{uid}. Claim inilah yang dibaca client (upgrade.js ->
 * checkIsAdminClaim) untuk memberi akses Premium penuh ke akun admin
 * TANPA melalui Google Play Billing sama sekali.
 *
 * SENGAJA TIDAK menyentuh users/{uid}.isPremium / .premiumExpiry, supaya
 * jalur admin ini tidak pernah bentrok dengan applyPremiumStatus() di atas
 * (yang murni dikelola oleh verifyGooglePlayPurchase / RTDN / cron
 * berdasarkan data pembelian Google Play asli).
 *
 * ⚠️ WAJIB: kunci firestore.rules supaya collection admins/{uid} hanya
 * bisa ditulis lewat Admin SDK/console (allow write: if false;), karena
 * siapa pun yang bisa menulis ke situ otomatis dapat Premium gratis.
 *
 * Setelah ditambahkan ke admins/{uid}, akun tsb perlu logout-login ulang
 * (atau tunggu refresh token) di client supaya claim baru terbaca —
 * upgrade.js sudah memanggil getIdTokenResult(true) untuk mempercepat ini.
 */
export const syncAdminPremiumClaim = onDocumentWritten(
  "admins/{uid}",
  async (event) => {
    const uid = event.params.uid;
    // Dokumen admins/{uid} masih ada setelah write ini -> jadikan admin.
    // Dokumen dihapus (event.data.after tidak exist) -> cabut status admin.
    const shouldBeAdmin = Boolean(event.data?.after?.exists);

    try {
      const userRecord = await auth.getUser(uid);
      const existingClaims = userRecord.customClaims || {};

      if (Boolean(existingClaims.admin) === shouldBeAdmin) {
        // Sudah sinkron, tidak perlu tulis ulang.
        return;
      }

      await auth.setCustomUserClaims(uid, {
        ...existingClaims,
        admin: shouldBeAdmin,
      });

      logger.info(
        `syncAdminPremiumClaim: claim admin untuk uid=${uid} di-set ke ${shouldBeAdmin}.`,
      );
    } catch (error) {
      // Kasus umum: id dokumen admins/{uid} tidak match uid Auth mana pun
      // (typo, atau akun sudah dihapus dari Firebase Auth).
      logger.error(
        `syncAdminPremiumClaim: gagal set custom claim admin untuk uid=${uid}:`,
        error,
      );
    }
  },
);
