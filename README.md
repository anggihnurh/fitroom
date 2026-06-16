# FitRoom — Workout Plan (Bulking Program: Back & Legs Priority)

Website PWA (Progressive Web App) statis interaktif berisi program latihan mingguan dengan fokus khusus untuk meningkatkan massa otot (bulking) dan prioritas pada latihan kaki (Legs) & punggung (Back), serta pemulihan aktif dengan bersepeda (Cycling).

## ✨ Fitur Utama

- 📋 **Program Bulking (Legs & Back Priority)** — Pembagian latihan 7 hari terstruktur untuk pertumbuhan otot optimal:
  - 🦵 **Legs A — Quad Focus** (Senin) — Compound Lower Body + Core Focus
  - 🔝 **Back A — Vertical Pull** (Selasa) — Compound Back + Biceps (V-Shape Focus)
  - 🦵 **Legs B — Posterior Chain** (Rabu) — Hamstring & Glutes + Core
  - 🧘 **Rest / Active Recovery** (Kamis) — Istirahat total & stretching (Otot tumbuh saat istirahat)
  - 🔝 **Back B — Horizontal Pull** (Jumat) — Back Thickness + Triceps
  - 🔥 **Push — Upper Body** (Sabtu) — Chest, Shoulders, Arms + Abs
  - 🚴 **Cycling — Active Recovery** (Minggu) — Gowes santai/long ride untuk kardio ringan
- 📱 **PWA (Progressive Web App) Support** — Dapat diinstal ke homescreen smartphone Android/iOS dengan ikon aplikasi custom (`icon.png`), standalone display mode (tanpa bar browser), dan optimasi mobile.
- ✅ **Dynamic Exercise Tracker** — Tracker interaktif untuk mencentang latihan harian yang otomatis tersimpan di `localStorage` per hari agar progres tidak hilang.
- 📊 **Dynamic Progress Bar** — Visualisasi persentase penyelesaian latihan hari ini secara real-time.
- 🥗 **Panduan Nutrisi Bulking** — Target protein harian (70-90g/hari), surplus kalori bersih (+200-300 kkal), hidrasi, serta rekomendasi menu harian lengkap dari sarapan hingga post-workout.
- ⚡ **Tips Konsistensi & Timeline Realistis** — Strategi menjaga habit berolahraga dan timeline progres fisik dari adaptasi awal hingga transformasi nyata di bulan ke-3.
- 🎨 **Premium Aesthetic & Responsive UI** — Antarmuka modern dengan Dark Theme, gradasi warna dinamis yang merepresentasikan setiap tipe latihan (Kuning untuk Legs, Ungu untuk Back, Merah untuk Push, Hijau untuk Cycling, Abu untuk Rest), micro-interactions yang mulus, dan layout responsif di desktop maupun smartphone.

## 📁 Struktur File

```text
workout-plan/
├── index.html          # Markup utama dan konfigurasi meta tags PWA
├── styles.css          # Styling CSS (Dark theme, layout grid/flex, gradasi warna, animasi)
├── data.js             # Database program latihan bulking, tips nutrisi, dan konsistensi
├── app.js              # Logika aplikasi (interaksi tab, progress tracking, & localStorage)
├── manifest.json       # Manifest PWA untuk setup "Add to Homescreen"
├── icon.png            # Ikon aplikasi PWA (512x512)
├── firebase.json       # Konfigurasi hosting Firebase (public dir: ".")
├── netlify.toml        # Konfigurasi hosting Netlify
├── vercel.json         # Konfigurasi hosting Vercel
├── program-bulking.jsx # File referensi program latihan dari Claude (React)
└── workout-plan.jsx    # File referensi program lama (React)
```

## 🛠 Jalankan Secara Lokal

Aplikasi ini tidak memerlukan proses build atau bundler apa pun. Anda bisa menjalankannya langsung di browser.

### Cara Cepat (Direct Open)
Buka file `index.html` langsung di browser pilihan Anda.

### Menggunakan Local Server (Direkomendasikan untuk PWA)
Agar fitur PWA (Service Worker/Manifest) berjalan dengan baik, disarankan untuk menjalankannya lewat local server:

```bash
# Menggunakan VS Code Live Server extension, atau
# Menggunakan npx http-server
npx http-server .
```

## 🚀 Deployment

Proyek ini telah dikonfigurasi untuk dideploy ke berbagai cloud provider terkemuka:

### Firebase Hosting (Sudah Dikonfigurasi)
Untuk mendeploy ke Firebase Hosting yang sudah terhubung:
```bash
# Install Firebase Tools (jika belum)
npm install -g firebase-tools

# Login ke Firebase
firebase login

# Deploy ke Hosting
firebase deploy
```

### Vercel / Netlify
Cukup hubungkan repositori GitHub Anda ke akun Vercel atau Netlify Anda. Kedua platform tersebut akan otomatis membaca file konfigurasi (`vercel.json` / `netlify.toml`) dan melakukan deploy dari root directory (`.`).
