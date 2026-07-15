# sync-web-assets.ps1
#
# Menyalin semua file halaman (html/css/js) dari root project ke folder www/,
# supaya www/ SELALU sinkron dengan source code sebelum `npx cap sync android`.
# Jalankan ini setiap kali habis edit/tambah halaman, sebelum build Android.
#
# upgrade.js SENGAJA dikecualikan dari copy biasa — dia butuh di-bundle dulu
# (lihat npm run build:upgrade) karena mengimpor package npm murni
# (@capgo/native-purchases) yang tidak bisa dimuat langsung dari CDN seperti
# Firebase SDK.
#
# Pakai: buka PowerShell di folder project, lalu jalankan:
#   .\sync-web-assets.ps1

$ErrorActionPreference = "Stop"

$root = $PSScriptRoot
$www = Join-Path $root "www"

if (-not (Test-Path $www)) {
    New-Item -ItemType Directory -Path $www | Out-Null
}

# Daftar file yang memang bagian dari web app (bukan file config/backend
# project seperti firebase.json, capacitor.config.json, functions/, dst —
# itu semua TIDAK perlu masuk www/).
$pages = @(
    "hitungan.css", "hitungan.html", "hitungan.js",
    "home.css", "home.html", "home.js",
    "huruf.css", "huruf.html", "huruf.js",
    "index.css", "index.html", "index.js",
    "kosakata.css", "kosakata.html", "kosakata.js",
    "listening.css", "listening.html", "listening.js",
    "login.css", "login.html", "login.js",
    "mjlpt.css", "mjlpt.html", "mjlpt.js",
    "n1.css", "n1.html", "n1.js",
    "n2.css", "n2.html", "n2.js",
    "n3.css", "n3.html", "n3.js",
    "n4.css", "n4.html", "n4.js",
    "n5.css", "n5.html", "n5.js",
    "premium-guard.js",
    "profile.css", "profile.html", "profile.js",
    "quiz-data.js",
    "quiz.css", "quiz.html", "quiz.js",
    "register.css", "register.html", "register.js",
    "riwayat.css", "riwayat.html", "riwayat.js",
    "setting.css", "setting.html", "setting.js",
    "soal.css", "soal.html", "soal.js",
    "tentang.html",
    "bahasa.css", "bahasa.html", "bahasa.js",
    "translations.js",
    "firebase.config.js",
    "upgrade.css", "upgrade.html"
    # upgrade.js TIDAK ada di sini dengan sengaja — dibundle terpisah di bawah.
)

$copied = 0
$missing = 0

foreach ($file in $pages) {
    $src = Join-Path $root $file
    if (Test-Path $src) {
        Copy-Item $src -Destination $www -Force
        $copied++
    } else {
        Write-Warning "Tidak ditemukan di root, dilewati: $file"
        $missing++
    }
}

Write-Host ""
Write-Host "Selesai copy $copied halaman ($missing tidak ditemukan)." -ForegroundColor Green
Write-Host "Sekarang bundle upgrade.js (butuh esbuild)..." -ForegroundColor Cyan
npm run build:upgrade

Write-Host ""
Write-Host "www/ sudah sinkron dengan root." -ForegroundColor Green
Write-Host "CATATAN: www/ masih punya kanji.* dan pilihbahasa.* dari versi lama" -ForegroundColor Yellow
Write-Host "yang tidak ada lagi di root. Cek manual apakah itu masih dipakai" -ForegroundColor Yellow
Write-Host "atau sudah usang (mungkin sudah digantikan struktur n1.html - n5.html)." -ForegroundColor Yellow
Write-Host ""
Write-Host "Lanjut: npx cap sync android"