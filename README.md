# Kelompok Ngelag
## 🎮 IndieArc - Game Store & Community Hub Berbasis Open Source

---

## 👥 Anggota Kelompok

* **Daffa Saba Al Ghazali** - 4525210019
* **Kevin Samuel Fernatyanan** - 4525210033
* **Dominikus Bernard Sirait** - 4525210022
* **Muhammad Tajdewa Fakhruddin** - 4525210050
* **Muhammad Haikal Azhari** - 4525210046
* **Muhamad Idwar Parditya** - 4525210111

---

## 🚀 Apa itu IndieArc?

IndieArc adalah prototipe platform yang dirancang untuk mendukung ekosistem game indie dalam satu tempat. Platform ini menghubungkan pemain yang ingin menemukan game dan mengikuti perkembangan komunitas dengan developer yang ingin memperkenalkan karya serta memantau aktivitas mereka.

Konten dan fitur IndieArc disusun dalam empat bagian utama: portal berita dan toko game untuk menemukan informasi maupun produk game, pusat acara dan Game Jam untuk menjelajahi kegiatan komunitas, pasar aset game untuk menemukan aset dengan pilihan lisensi yang beragam, serta dashboard pengembang dan riwayat transaksi untuk melihat informasi publikasi dan aktivitas pembelian.

Proyek ini dibuat sebagai prototipe antarmuka website menggunakan HTML, CSS, dan JavaScript. Fokusnya adalah menyajikan pengalaman yang mudah dijelajahi melalui tampilan bertema game, navigasi yang jelas, dan tata letak yang responsif. IndieArc menjadi gambaran awal tentang bagaimana kebutuhan pemain, kreator, dan komunitas game indie dapat dipertemukan dalam sebuah platform.

---

## ✨ Fitur-Fitur Utama Website

### 1. 🛍️ Toko Game & Portal Berita Global (`Index.html`)

* **Global News Spotlight:** Banner berita utama yang menyajikan liputan mendalam, *developer story*, pengumuman demo, *devlog*, hingga festival game indie.
* **Tautan Eksternal (External Store Links):** Integrasi tautan langsung ke toko resmi seperti Steam dan itch.io.
* **Toko Game Langsung (Direct Purchase Store):** Katalog game buatan developer lokal yang dipublikasikan langsung di platform IndieArc.
* **Label Demo Game (Game Demo Badge):** Penanda visual khusus untuk membedakan game yang menyediakan versi uji coba gratis.

### 2. 🏆 Pusat Acara & Game Jam (`indie.html`)

* **Banner Internal Game Jam:** Informasi event tahunan IndieArc lengkap dengan rincian tema, jadwal pendaftaran, mentorship, dan total hadiah.
* **Jadwal Acara Eksternal:** Pusat informasi kegiatan luar seperti Global Game Jam, webinar pengembangan game, dan meetup komunitas.
* **Informasi Pendaftaran:** Ringkasan status pendaftaran dan jadwal kegiatan agar pengguna mudah membandingkan event.

### 3. 📦 Pasar Aset Game (`assets.html`)

* **Kategori Aset Berbayar (Commercial Asset):** Paket aset 3D (FBX), sprite 2D, paket tekstur, dan UI kit dengan ketersediaan harga.
* **Kategori Aset Sumbangan (Donated / CC0 Asset):** Efek suara 8-bit, musik BGM, dan model gratis hasil sumbangan komunitas dengan kejelasan lisensi.
* **Penyaringan Aset CSS (Pure CSS Filter System):** Pemfilteran kategori aset berbayar/gratis secara instan tanpa pemuatan ulang (*reload*) halaman menggunakan pseudo-class `:checked`.

### 4. 📊 Dashboard Pengembang & Riwayat Transaksi (`dev.html`)

* **Kartu Pemantauan Analitik (Analytics Monitoring Cards):** Ringkasan statistik statistik total pemain aktif, jumlah unit terjual, dan pendapatan bersih.
* **Tabel Status Publikasi Game:** Rekapitulasi performa listing game (status published/draft, harga, dan statistik unduhan).
* **Tabel Aktivitas Pembeli Terbaru:** Log riwayat transaksi pembeli game/aset secara *real-time*.
* **Riwayat Pembelian Pribadi (Personal Purchase History):** Daftar riwayat transaksi pengguna beserta akses unduh file produk.

---

## 📜 Riwayat Perkembangan (Changelog)

### [v0.1] - UI Prototype

* 🎨 **Antarmuka & Desain:** Implementasi tema *Cyberpunk / Gaming Aesthetic* menggunakan CSS  (`style.css`)
* ⚡ **Sistem Navigasi:** Menggunakan `radio input` untuk transisi halaman yang cepat dan ringan
* 📱 **Layout Responsif:** Pengaturan tampilan fleksibel berbasis Grid & Flexbox untuk berbagai ukuran layar
* 📑 **Integrasi 4 Halaman Utama:** Selesainya rancangan halaman Utama/Store, Event Hub, Pasar Aset, dan Dashboard Developer

### [v0.2] - Akun dan beberapa tambahan
* 📝 **Halaman Login dan Registrasi:** Menambahkan Fitur *Login dan Regristrasi* Akun
* 🔍 **Bar Pencarian:** Menggunakan keyword berdasarkan Judul game (h3)
* 🖱️ **Dev Hub & Upload Game:** Halaman DevHub yang hanya bisa di akses saat mode Developer dan memiliki fitur menambahkan dan mengatur Game
* 🦶 **Footer:** Berisi navigasi, Komunitas dan Kontributor
* 🐞 **Bugfixed:** Memperbaiki dan Merapihkan beberapa fitur dan halaman

### [v0.3] - Dev Mode update
* 🤵 **Penyesuaian Dev Mode:** Penyesuaian fitur mode Dev seperti daftar event, upload aset, dan akses dev hub
* 📃 **Lisensi:** lisensi dapat dibuka dan diedit atau dikostumisasi oleh dev (untuk konsep ini dibuat dalam bentuk txt)
* 👤 **Guest Mode:** Menambahakan opse mode Tamu di Login
* 🗝️ **Lupa Password:** Menambahkan Fitur Lupa Password
* 🗑️ **Menghapus Reset Transaksi:** Menghapus fitur Reset Transaksi di halaman Histori
* 📁 **Mengahpus repositori dan kontrobutor:** secara sederhana tidak perlu
* 🐞 **Bugfixed:** Memperbaiki dan Merapihkan beberapa fitur dan halaman (lagi)

---
