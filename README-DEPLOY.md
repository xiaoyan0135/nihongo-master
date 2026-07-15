# Panduan Deploy — Nihongo Master Premium (Google Play Billing)

## 1. Setup awal

```bash
npm install   # otomatis install dependency di functions/ juga (npm workspaces)
npm install -g firebase-tools   # kalau belum ada
firebase login
firebase use nihongo-master-91287
```

## 2. Buat Subscription + Base Plan di Play Console

Google Play Billing **hanya bisa dibuat setelah APK/AAB yang sudah include
billing library pernah diupload minimal ke track Internal Testing.** Jadi
urutannya: build dulu dengan `@capgo/native-purchases` terpasang → upload ke
Internal Testing → baru bisa buat produk.

1. Buka Play Console → app kamu → **Monetize > Products > Subscriptions**.
2. Buat subscription baru dengan Product ID: `premium_subscription`
   (harus sama persis dengan `SUBSCRIPTION_PRODUCT_ID` di `upgrade.js` dan
   `functions/index.js`).
3. Tambahkan 2 base plan:
   - `monthly-plan` — recurring, ¥900 / bulan
   - `yearly-plan` — recurring, ¥7.500 / tahun
   (Base plan ID ini harus sama persis dengan `BASE_PLAN_BY_UI_VALUE` di
   `upgrade.js`.)
4. Aktifkan (Activate) kedua base plan.

## 3. Beri akses Cloud Functions ke Play Developer API

Cloud Functions perlu bisa memanggil Google Play Developer API untuk
memverifikasi purchaseToken. Tidak perlu key file — cukup beri akses ke
service account bawaan Cloud Functions:

1. Aktifkan **Google Play Android Developer API** di Google Cloud Console,
   project yang sama dengan project Firebase kamu
   (`console.cloud.google.com/apis/library/androidpublisher.googleapis.com`).
2. Buka Play Console → **Setup > API access**.
3. Cari service account default Cloud Functions
   (`<project-id>@appspot.gserviceaccount.com`, atau service account lain
   kalau kamu set `serviceAccount` khusus saat deploy) dan klik **Grant access**.
4. Beri permission:
   - **View app information (read-only)**
   - **Manage orders and subscriptions**
5. Simpan.

> Kalau kamu memakai Cloud Functions gen 2 dengan service account custom,
> pastikan itu yang di-invite di langkah 3, bukan service account default.

## 4. Deploy functions & rules dulu (supaya topic Pub/Sub RTDN dibuat)

```bash
firebase deploy --only firestore:rules,firestore:indexes,functions
```

Function `playRtdnHandler` otomatis membuat Pub/Sub topic bernama
`play-rtdn-notifications` saat deploy pertama kali.

## 5. Daftarkan Real-time Developer Notifications (RTDN)

1. Buka Play Console → **Monetize > Monetization setup**.
2. Di bagian **Real-time developer notifications**, isi:
   - Topic name: `projects/<PROJECT_ID>/topics/play-rtdn-notifications`
     (ganti `<PROJECT_ID>` dengan project ID Firebase/GCP kamu, mis.
     `nihongo-master-91287`)
3. Simpan. Play Console otomatis memberi izin publish ke topic tersebut untuk
   service account `google-play-developer-notifications@system.gserviceaccount.com`.
4. Klik **Send test notification** untuk memastikan topic-nya benar (cek log
   function `playRtdnHandler` di Firebase Console — harus muncul log,
   meskipun akan gagal karena payload test tidak berisi `purchaseToken`
   asli, itu wajar).

## 6. Tambahkan permission Billing di Android

Di `android/app/src/main/AndroidManifest.xml`, tambahkan sebelum
`</manifest>`:

```xml
<uses-permission android:name="com.android.vending.BILLING" />
```

(`@capgo/native-purchases` biasanya menambahkan ini otomatis lewat Gradle
manifest merge, tapi cek manual kalau build gagal atau billing tidak
muncul.)

## 7. Build & sync Capacitor

`upgrade.js` sekarang mengimpor `@capgo/native-purchases`, package npm murni
yang **tidak** bisa dimuat langsung dari CDN seperti Firebase SDK
sebelumnya. Perlu di-bundle dulu:

```bash
npm run build:upgrade   # bundle upgrade.js -> www/upgrade.js pakai esbuild
```

Pastikan proses build kamu selanjutnya (bundler lain atau copy manual) tetap
menghasilkan folder `www/` berisi `upgrade.html`, `upgrade.css`,
`www/upgrade.js` (hasil bundle, bukan source `upgrade.js` mentah),
`premium-guard.js`, `firebase.config.js`, `riwayat.html`, `riwayat.css`,
`riwayat.js`, lalu:

```bash
npx cap sync android
```

## 8. Testing

1. Upload build ke **Internal Testing** track di Play Console.
2. Tambahkan akun Gmail penguji di **Setup > License testing**.
3. Install app dari Play Store (bukan sideload) di device yang login dengan
   akun penguji tersebut — pembelian akan gratis (tidak charge kartu asli).
4. Coba alur: beli bulanan → cek Firestore `users/{uid}.isPremium` jadi
   `true` → buka "Kelola Langganan" → batalkan dari halaman Google Play →
   tunggu RTDN masuk (biasanya instan di sandbox) → cek `isPremium` balik
   `false` setelah masa berlaku habis.

## Yang berubah dari versi sebelumnya (Stripe → Google Play Billing)

- **`firestore.rules`**: field terkunci sekarang `isPremium`, `premiumExpiry`,
  `googlePlayPurchaseToken`, `googlePlayProductId`, `googlePlayBasePlanId`,
  `googlePlaySubscriptionState` — semua hanya bisa ditulis Cloud Functions
  lewat Admin SDK. `users/{uid}/payments` tetap read-only dari client.
- **`upgrade.js`**: tombol upgrade sekarang memanggil
  `NativePurchases.purchaseProduct()` dari `@capgo/native-purchases`
  (subscription native Google Play), bukan redirect ke Stripe Checkout.
  Setelah purchase sukses di client, `purchaseToken`-nya dikirim ke Cloud
  Function `verifyGooglePlayPurchase` untuk diverifikasi — Premium baru
  benar-benar aktif setelah verifikasi server berhasil. Tombol "Kelola
  Langganan" sekarang memanggil `NativePurchases.manageSubscriptions()`
  (membuka halaman native Google Play), tidak lagi lewat Stripe Customer
  Portal.
- **`functions/index.js`**: fungsi Stripe (`createStripeCheckoutSession`,
  `stripeWebhook`, `createBillingPortalSession`) dihapus. Diganti:
  - `verifyGooglePlayPurchase` — verifikasi purchaseToken ke Play Developer
    API, aktivasi Premium, acknowledge server-side.
  - `checkPremiumStatus` — verifikasi ulang live ke Play API setiap dipanggil
    (bukan cuma baca cache Firestore).
  - `playRtdnHandler` — menangani Real-time Developer Notifications
    (perpanjangan, pembatalan, refund, grace period) lewat Pub/Sub.
  - `dailyPremiumExpiryCheck` — jaring pengaman harian kalau RTDN gagal
    terkirim.
- **`firebase.config.js`**: `createCheckoutSession` dan `openBillingPortal`
  dihapus, diganti `verifyGooglePlayPurchase`.
- **`package.json`**: tambah dependency `@capgo/native-purchases` dan
  `esbuild` (untuk bundling `upgrade.js`, lihat langkah 7).
- **`upgrade.html`**: bagian metode pembayaran diringkas jadi "Ditagih lewat
  Google Play" saja (tidak ada lagi opsi PayPay/kartu kredit terpisah,
  karena semuanya ditagih Google Play sesuai metode pembayaran yang user
  daftarkan di akun Google mereka).
- **`premium-guard.js`**: tidak berubah — tetap memanggil `checkPremiumStatus`
  (Cloud Function), bukan menulis Firestore langsung dari client.
- **`riwayat.html` + `riwayat.js`**: tidak berubah secara struktur — tetap
  membaca `users/{uid}/payments`, sekarang ditulis oleh
  `verifyGooglePlayPurchase` dan `playRtdnHandler`, bukan `stripeWebhook`.

## Yang masih perlu kamu putuskan/kerjakan sendiri

- **Tidak ada lagi pembayaran via web** (dulu Stripe Checkout bisa dibuka di
  browser mana saja). Google Play Billing hanya berjalan di app Android asli
  yang diinstal dari Play Store — kalau kamu juga punya versi web/PWA,
  kamu perlu jalur pembayaran terpisah untuk itu (mis. tetap pakai Stripe
  khusus web, dengan flag platform di client).
- **iOS**: `@capgo/native-purchases` juga mendukung StoreKit 2, tapi
  `functions/index.js` di sini baru menangani verifikasi Android/Play
  Developer API. Kalau nanti rilis iOS, perlu tambahan Cloud Function untuk
  verifikasi App Store receipt/JWS secara terpisah.
- **Harga di Play Console adalah sumber kebenaran** — ubah teks
  `upgrade.html` (¥900/¥7.500) kalau harga base plan di Play Console beda,
  atau lebih baik ambil harga langsung dari
  `NativePurchases.getProducts()` (field `priceString`) supaya selalu sinkron
  otomatis dan tidak perlu diubah manual dua tempat.
- **Proteksi konten premium sesungguhnya**: sama seperti sebelumnya — kalau
  materi premium ditaruh statis di HTML, tetap bisa dibaca lewat View
  Source. Solusi jangka panjang: sajikan lewat endpoint backend yang
  mengecek status dulu.
