---
name: video-cerita-balok
description: Membuat video cerita pendek 3D vertikal (TikTok, Reels, Shorts) berbahasa Indonesia dengan tokoh balok orisinal, dari ide mentah sampai MP4 jadi - naskah, shot, animasi, caption satu kata, musik, dan efek suara. Pakai skill ini setiap kali pengguna minta video cerita 3D, animasi gaya balok atau mirip Roblox, cerita kampung, legenda buatan, horor lucu, cerita POV anak, karakter 3D joget atau loncat, "bikin video kayak gini" untuk cerita bergambar 3D, atau mau mengubah naskah atau rekaman narasi jadi video, walau tidak menyebut kata skill.
---

# Video Cerita Balok

Satu file `episode.json` berisi tokoh dan daftar shot. Teks narasi menempel di tiap shot, jadi potongan gambar dan caption otomatis mengikuti suara. Mesin 3D sudah jadi; tugasmu adalah cerita dan penyutradaraan.

## Alur

1. **Cerita.** Baca `references/cerita.md`, lalu tulis naskah. Kalau pengguna cuma memberi tema, pilih sendiri aturan dunia yang paling segar dan lanjutkan. Kalau pengguna memberi naskah, pertahankan kata-katanya.
2. **Siapkan mesin** (sekali per sesi): `bash <folder skill>/scripts/siapkan.sh ./kerja`, lalu bekerja di `./kerja`. Butuh Node, Python, ffmpeg, Chromium lewat Playwright, dan akses npm. Kalau ada yang tidak tersedia, katakan apa yang kurang, dan serahkan naskah serta `episode.json` yang bisa dirender di komputer pengguna.
3. **Shot.** Baca `references/episode.md` untuk semua isian. Tulis `./kerja/episode.json`. Lihat `assets/contoh/episode.json` sebagai patokan kualitas, tetapi jangan pakai ulang cerita atau tokohnya.
4. **Waktu.** `python3 scripts/waktu.py episode.json` memakai tempo perkiraan. Kalau ada rekaman: tambahkan `--narasi suara.wav`.
5. **Periksa.** `node scripts/render.mjs episode.json --periksa --lembar lembar.jpg`, lalu buka `lembar.jpg` dan nilai setiap shot dengan daftar di bawah. Perbaiki dan ulangi. Ini hanya belasan detik, sedangkan render penuh bermenit-menit, jadi semua kesalahan ditangkap di sini.
6. **Suara dan render.** `python3 scripts/audio.py episode.json -o mix.wav`, lalu `node scripts/render.mjs episode.json --keluar video.mp4 --audio mix.wav`. Jalankan di latar belakang dan pantau lognya kalau batas waktu perintah pendek.
7. **Serahkan** MP4, ditambah usulan judul, caption unggahan, dan 3 sampai 5 tagar.

## Narasi suara

Skill ini tidak membuat suara orang. Tanyakan sekali apakah pengguna sudah punya rekaman. Kalau belum, berikan naskah bersih siap tempel ke layanan teks-ke-suara (misalnya Google AI Studio) atau untuk direkam sendiri, dan tawarkan versi musik + caption dulu. Setelah suara datang, cukup ulangi langkah 4 sampai 6. Teks di `episode.json` harus sama dengan yang diucapkan; kalau beda, caption akan meleset, jadi betulkan teksnya mengikuti rekaman.

Kalau tersedia alat transkripsi dengan waktu per kata, simpan hasilnya dan tambahkan `--kata kata.json`; ini lebih presisi daripada menebak dari jeda. Tanpa itu, jelaskan bahwa caption diselaraskan ke jeda suara dan bisa meleset sedikit.

## Standar gambar

Periksa di lembar shot:

- Subjek kalimat terlihat dan bisa dikenali dalam setengah detik. Kalau narasi menyebut "cangkir", cangkir itu yang besar di layar.
- Wajah tidak tertutup caption (caption ada di 70% tinggi layar), tidak terpotong, dan ekspresinya cocok dengan kalimat.
- Ukuran shot berganti-ganti. Dua shot berurutan dengan jenis, arah, dan latar yang sama terasa seperti gambar macet.
- Benda dan tokoh menapak, tidak saling tembus, kamera tidak masuk ke dinding.
- Tokoh berhadapan saat berbicara. Arah hadapnya konsisten antar shot.
- Benda yang disebut di awal lalu muncul lagi di akhir tampil dengan bentuk dan warna yang sama.

## Orisinalitas

Kalau pengguna mengirim video acuan, ambil tekniknya saja: panjang shot, jenis kamera, cara caption, bentuk alur. Buat aturan dunia, tokoh, makhluk, kalimat, dan akhir cerita yang baru, karena menyalin cerita atau tokoh orang bisa membuat akun pengguna dilaporkan dan merugikan pembuatnya. Tokoh skill ini gaya balok umum; jangan menambahkan logo, nama gim, atau karakter terkenal, dan jangan menyebut videonya dibuat di Roblox.

Jaga cerita aman untuk penonton umum: seram boleh, tetapi tanpa darah, dan jangan menjadikan suku, agama, atau orang sungguhan bahan ejekan.
