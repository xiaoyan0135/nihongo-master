# Panduan Deploy — Nihongo Master Premium

## 1. Setup awal

```bash
npm install   # sekarang otomatis install dependency di functions/ juga (npm workspaces)
npm install -g firebase-tools   # kalau belum ada
firebase login
firebase use nihongo-master-84822
```

## 2. Dependency `functions`

Sudah otomatis ter-install lewat `npm install` di root (lihat `"workspaces": ["functions"]`
di `package.json`). Tidak perlu `cd functions && npm install` terpisah lagi.
`functions/package.json` tetap dipertahankan sebagai file terpisah karena
Firebase CLI mewajibkannya untuk menentukan dependency apa saja yang
di-deploy ke server — bukan sekadar untuk instalasi lokal.

## 3. Buat Product + Price di Stripe

1. Buka https://dashboard.stripe.com/products → buat produk "MyJLPT Premium".
2. Buat Price: ¥10.000 / bulan, recurring.
3. Catat `price_id`-nya (format `price_xxx...`).

## 4. Set secrets Cloud Functions

```bash
firebase functions:secrets:set STRIPE_SECRET_KEY
firebase functions:secrets:set STRIPE_PRICE_ID
```

(masukkan secret key dari Stripe Dashboard > Developers > API keys, dan price_id dari langkah 3)

`STRIPE_WEBHOOK_SECRET` diisi belakangan (lihat langkah 6).

## 5. Ganti domain di `functions/index.js`

Ganti `SUCCESS_URL`, `CANCEL_URL`, dan `PORTAL_RETURN_URL` dari
`https://YOUR_DOMAIN/...` ke domain tempat `upgrade.html` benar-benar di-host.

## 5b. Aktifkan Stripe Customer Portal (untuk fitur "Kelola Langganan")

1. Buka https://dashboard.stripe.com/settings/billing/portal
2. Aktifkan portal, izinkan "Cancel subscriptions" minimal.
3. Simpan. Tanpa langkah ini, `createBillingPortalSession` akan error.

## 6. Deploy functions & rules, lalu daftarkan webhook

```bash
firebase deploy --only firestore:rules,firestore:indexes,functions
```

Setelah deploy, salin URL fungsi `stripeWebhook` (muncul di output, formatnya
`https://REGION-PROJECT.cloudfunctions.net/stripeWebhook`). Lalu:

1. Buka https://dashboard.stripe.com/webhooks → "Add endpoint".
2. URL: URL `stripeWebhook` di atas.
3. Events yang didengarkan: `checkout.session.completed`, `invoice.paid`,
   `customer.subscription.updated`, `customer.subscription.deleted`.
4. Salin "Signing secret" (`whsec_...`), lalu:
   ```bash
   firebase functions:secrets:set STRIPE_WEBHOOK_SECRET
   firebase deploy --only functions
   ```
   (deploy ulang supaya secret baru terpakai)

## 7. Build & sync Capacitor

Pastikan proses build kamu (apa pun itu — bundler atau copy manual) benar-benar
menghasilkan folder `www/` berisi `upgrade.html`, `upgrade.css`, `upgrade.js`,
`premium-guard.js`, `firebase.config.js`, `riwayat.html`, `riwayat.css`,
`riwayat.js`, lalu:

```bash
npx cap sync android
```

## Yang berubah dari versi sebelumnya

- **`firestore.rules`**: field `isPremium`, `premiumExpiry`, `stripeCustomerId`,
  `stripeSubscriptionId` tidak lagi bisa ditulis dari client sama sekali —
  hanya lewat Admin SDK di Cloud Functions. Tambahan: subcollection
  `users/{uid}/payments` — bisa dibaca pemiliknya, tidak bisa ditulis client.
- **`upgrade.js`**: tombol upgrade sekarang membuat Stripe Checkout Session
  sungguhan lewat Cloud Function `createStripeCheckoutSession`, bukan toast
  placeholder. Saat sudah Premium, tombol utama berganti jadi
  "⚙️ Kelola Langganan" + link ke Riwayat Pembayaran.
- **`functions/index.js`**: `createStripeCheckoutSession`, `stripeWebhook`
  (mengaktifkan Premium + mencatat riwayat pembayaran setelah `invoice.paid`),
  `checkPremiumStatus`, `dailyPremiumExpiryCheck`, dan
  **`createBillingPortalSession`** (baru — untuk kelola/batalkan langganan
  lewat Stripe Customer Portal).
- **`premium-guard.js`**: tidak lagi menulis `isPremium: false` langsung dari
  client — sekarang memanggil `checkPremiumStatus` (Cloud Function).
- **`riwayat.html` + `riwayat.js`** (baru): halaman Payment History, membaca
  `users/{uid}/payments` yang ditulis otomatis oleh webhook Stripe.
- **`capacitor.config.json`**: nama file diperbaiki (sebelumnya
  `capacitor_config.json` pakai underscore, tidak akan terbaca Capacitor CLI).
- **`index.js`** (baru, untuk `index.html`): navigasi menu, sapaan, quote
  harian, dan statistik dari Firestore.

## Yang masih perlu kamu putuskan sendiri

- **Proteksi konten premium sesungguhnya**: kalau materi premium (teks,
  audio, dst) ditaruh statis di halaman HTML, itu tetap bisa dibaca lewat
  View Source meski `premium-guard.js` me-redirect. Solusi jangka panjang:
  sajikan konten premium lewat endpoint backend yang mengecek status dulu,
  baru mengirim datanya.
- **Konfirmasi harga di Stripe cocok dengan yang ditampilkan di `upgrade.html`**
  (saat ini ¥1.000/bulan) — Price ID di Stripe Dashboard yang menentukan
  tagihan sungguhan, bukan teks HTML.
