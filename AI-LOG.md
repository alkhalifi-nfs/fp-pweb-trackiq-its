# Catatan penggunaan AI (AI-LOG)

Sesuai butir I proposal, setiap penggunaan AI dalam proyek ini dicatat di sini. Kode di repositori ini dibuat dengan bantuan AI, jadi wajib dibaca, dicoba, dan dipahami tim sebelum presentasi.

## Alat yang dipakai

- **Claude Opus 5.5 (Anthropic)** di aplikasi Claude, mode Claude Code: agen AI yang bisa membaca dan menulis file, menjalankan perintah, dan membuka browser untuk menguji website.

## Log

### 1. Melengkapi proposal (5 Desember 2026)

- **Permintaan:** mencari bagian proposal yang bisa diisi tanpa menunggu mitra, dengan isi yang sederhana dan jelas.
- **Hasil:** AI mengusulkan isinya. Tim memeriksa dan menyetujui, lalu AI menambahkannya ke dokumen proposal.

### 2. Membuat website (5 Desember 2026)

- **Permintaan (ringkas):** mengimplementasikan desain dari proposal menjadi website, mulai dari struktur repositori, repositori GitHub, push, sampai deploy. Kode harus sederhana dan mudah dijelaskan saat presentasi, dan setiap bagian dicek sebelum lanjut.
- **Yang dikerjakan AI:**
  - Mempelajari website lama trackiqits.com dan mengambil konten aslinya: teks, logo, ikon, jejak GPS lintasan, dan rekaman RaceBox sesi #09 dan #10 (dari file live.js website lama).
  - Menulis semua file HTML, CSS, JavaScript, dan data JSON di repositori ini, juga README.md.
  - Membuat `img/og-image.png` dari template HTML yang dirender dengan Microsoft Edge tanpa tampilan (headless).
  - Menguji di browser: lebar 360 px dan layar lebar, tidak ada geser ke samping, tidak ada error di console, simulasi sinyal putus di Live, pesan error formulir, dan perbandingan sesi.
  - Membuat repositori GitHub dan mengaktifkan GitHub Pages.
- **Keputusan yang diambil AI dan perlu disetujui tim:**
  - Halaman Live memutar ulang rekaman asli dengan kecepatan nyata, karena modul 4G belum mengirim data langsung.
  - Waktu 0–100 km/j dan kecepatan puncak sesi #10 dihitung dari rekaman 10 sampel per detik.
  - Angka dibulatkan dengan `toFixed()` agar sama dengan website lama (misalnya 2,565 s tampil 2,56 s).
  - Nomor WhatsApp diambil dari lampiran proposal.

### 3. Menyesuaikan dengan desain Figma "Revisi UI v2" (5 Desember 2026)

- **Permintaan (ringkas):** menyesuaikan website dengan desain Figma revisi tim.
- **Yang dikerjakan AI:**
  - Membaca frame Figma (Beranda, Produk, Pesan unit, versi desktop 1280 px dan HP 360 px, termasuk keadaan error formulir) beserta warna, huruf, dan catatan revisinya.
  - Mengunduh ikon, grafik kecil, ilustrasi unit, dan jejak GPS dari Figma ke folder `img/`.
  - Menulis ulang `css/style.css` dengan warna dan huruf dari Figma (Archivo dan Big Shoulders Display), lalu menulis ulang semua halaman.
  - Membuat halaman baru `produk.html` dan `pesan.html` beserta `js/pesan.js` (ringkasan pesan, ringkasan kesalahan, kirim lewat WhatsApp atau email).
  - Menata halaman yang tidak ada di Figma (Live, Sesi, Detail sesi, Rekor, Cara kerja, Kontak) dengan komponen yang sama: struk bergerigi, kartu Live, tabel perbandingan, dan kelas latar.
  - Menghapus `masuk.html`, `js/masuk.js`, `js/beranda.js`, dan `img/logo.webp` yang tidak dipakai lagi, lalu membuat ulang `img/og-image.png` dengan gaya baru.
  - Menguji di browser: membandingkan tangkapan layar dengan Figma, mencoba formulir (isian kosong, email salah, jumlah, unit dari alamat), menu HP, siaran Live, dan perbandingan sesi, lalu memastikan tidak ada yang meluber di lebar 320 sampai 1440 px.
- **Keputusan yang diambil AI dan perlu disetujui tim:**
  - Nomor WhatsApp tetap 0881-3373-340 sesuai proposal. Di Figma tertulis 0881-3373-3340, kemungkinan salah ketik.
  - Menu Masuk tim langsung membuka login asli di trackiqits.com/login/, jadi halaman `masuk.html` dihapus.
  - Halaman Kontak tetap ada, walaupun Pesan unit juga punya bagian kontak dan lokasi.
  - Harga dan varian unit masih contoh, sesuai catatan di Figma.

## Yang wajib dicek tim

- [ ] Setiap anggota membaca file bagiannya dan bisa menjelaskan alurnya (lihat "Pembagian penjelasan saat presentasi" di README.md).
- [ ] Nomor WhatsApp (proposal dan Figma berbeda) dan tanggal sesi #10 dikonfirmasi ke mitra.
- [ ] Harga dan varian unit disetujui tim sebelum presentasi.
- [ ] Website dicoba di HP masing-masing.
- [ ] Setiap perubahan oleh tim setelah ini dicatat di tabel di bawah.

## Perubahan oleh tim

| Tanggal | File atau bagian | Perubahan | Oleh |
|---|---|---|---|
| | | | |
