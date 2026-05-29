# 🎓 E-Lulus - Sistem Informasi Kelulusan Siswa

E-Lulus adalah aplikasi web responsif dan modern untuk memudahkan siswa melihat pengumuman kelulusan mereka secara online. Dibangun menggunakan React.js dan menggunakan Google Sheets sebagai database (melalui Google Apps Script API).

## ✨ Fitur Utama
- **Pencarian Cepat:** Siswa dapat mencari status kelulusan berdasarkan NISN.
- **Desain Premium:** Menggunakan efek *Glassmorphism*, transisi halus, dan responsif di semua perangkat.
- **Aman & Cepat:** Menggunakan API perantara sehingga data siswa secara keseluruhan tidak bisa diunduh oleh publik.

## 🚀 Panduan Instalasi Lokal (Bagi Developer/Admin)

Karena proyek ini sudah diinisialisasi, Anda bisa menjalankannya di komputer lokal Anda dengan langkah berikut:

1. Buka terminal/Command Prompt dan arahkan ke folder ini:
   ```bash
   cd c:\laragon\www\E-Lulus
   ```
2. Instal dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
4. Buka browser dan akses URL yang muncul di terminal (biasanya `http://localhost:5173`).

## 📊 Pengaturan Database (Google Sheets)

Agar aplikasi dapat membaca data kelulusan, Anda perlu mengatur Google Sheets dan Apps Script.

1. **Siapkan Google Sheets**
   Buat Google Sheets baru. Pada Baris 1 (Header), buat persis kolom berikut:
   - Kolom A: `nisn`
   - Kolom B: `nama`
   - Kolom C: `kelas`
   - Kolom D: `rataRata`
   - Kolom E: `status` (Isi dengan "Lulus" atau "Tidak Lulus")
   
   Isi data siswa mulai dari baris ke-2 ke bawah.

2. **Pasang Google Apps Script**
   - Buka file `Google_Apps_Script.js` yang ada di folder ini.
   - Salin seluruh kodenya.
   - Di Google Sheets Anda, klik **Ekstensi > Apps Script**.
   - Hapus kode bawaan, lalu **paste/tempel** kode yang Anda salin.
   - Simpan (ikon disket).

3. **Deploy API**
   - Di pojok kanan atas Apps Script, klik **Terapkan (Deploy)** > **Deployment Baru**.
   - Pilih jenis: **Aplikasi Web (Web App)**.
   - Deskripsi: `API V1` (bebas).
   - Akses: Pilih **"Siapa saja" (Anyone)**.
   - Klik **Terapkan**. Jika diminta otorisasi, berikan izin.
   - Anda akan mendapatkan **URL Aplikasi Web**. Salin URL tersebut!

4. **Hubungkan ke React**
   - Buka file `src/App.jsx`.
   - Cari baris kode berikut:
     `const GAS_URL = "YOUR_GOOGLE_APPS_SCRIPT_URL_HERE"`
   - Ganti `YOUR_GOOGLE_APPS_SCRIPT_URL_HERE` dengan URL yang Anda salin dari langkah 3.

## 🌍 Cara Hosting Gratis di Vercel

1. Buat akun di [Vercel](https://vercel.com).
2. Jika Anda menggunakan GitHub, *push* proyek ini ke repository GitHub Anda, lalu import repository tersebut di Vercel.
3. Jika menggunakan CLI (Command Line), buka terminal di folder ini dan ketik:
   ```bash
   npm i -g vercel
   vercel
   ```
4. Vercel akan secara otomatis mendeteksi bahwa ini adalah proyek Vite/React dan mengonfigurasinya. Dalam beberapa detik, aplikasi Anda sudah online dan bisa diakses oleh seluruh siswa!

---
*Dibuat dengan ❤️ untuk kemajuan pendidikan.*
