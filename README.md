# TrackIQ ITS: redesain website

Redesain website [trackiqits.com](https://trackiqits.com) milik TrackIQ ITS, divisi telemetri tim riset Wiranala ITS. Dibuat oleh Kelompok 7 untuk final project mata kuliah Pemrograman Web ITS.

- **Website hasil redesain:** https://alkhalifi-nfs.github.io/fp-pweb-trackiq-its/
- **Website asli mitra:** https://trackiqits.com
- **Desain:** Figma "TrackIQ ITS - Revisi UI v2" buatan Kelompok 7

Website ini hanya memakai HTML, CSS, dan JavaScript biasa: tanpa framework, tanpa proses build, dan tanpa server sendiri.

## Halaman

| Halaman | File | Isi |
|---|---|---|
| Beranda | `index.html` | Hero oranye dengan contoh kartu Live, alur sensor ke HP, rekor lintasan, dua cara pakai, tiga unit, ajakan menghubungi tim |
| Produk | `produk.html` | Unit unggulan, dua unit lain, tabel perbandingan, dan cara memesan |
| Pesan unit | `pesan.html` | Pilih unit dan jumlah, isi data, lalu pesan dirangkai untuk WhatsApp atau email. `pesan.html?unit=logger` memilih unit dari alamat |
| Live | `live.html` | Kecepatan, grafik, jarak, waktu, dan posisi kendaraan berubah 10 kali per detik tanpa memuat ulang. Muncul "Data tertunda" bila data berhenti masuk |
| Sesi | `sesi.html` | Daftar semua sesi, satu struk per sesi |
| Detail sesi | `sesi-detail.html?id=09` | Struk hasil resmi satu sesi, tombol putar ulang dan bandingkan |
| Putar ulang sesi | `live.html?sesi=10` | Rekaman sesi yang dipilih diputar di halaman Live |
| Rekor | `rekor.html` | Struk rekor lintasan dan tabel perbandingan dua sesi (`rekor.html?a=10` memilih Sesi A) |
| Cara kerja | `cara-kerja.html` | Empat tahap T1–T4, isi setiap sampel data, arti ukuran drag |
| Kontak | `kontak.html` | WhatsApp, email, Instagram, peta, dan formulir yang menyusun pesan |

Menu **Masuk tim** langsung membuka halaman login asli di https://trackiqits.com/login/.

Figma hanya menggambar Beranda, Produk, dan Pesan unit. Halaman lain memakai warna, huruf, dan komponen yang sama dari desain itu.

## Struktur folder

```
fp-pweb-trackiq-its/
├── index.html            Beranda
├── produk.html           Produk
├── pesan.html            Pesan unit
├── live.html             Live
├── sesi.html             Daftar sesi
├── sesi-detail.html      Detail satu sesi
├── rekor.html            Rekor dan bandingkan sesi
├── cara-kerja.html       Cara kerja
├── kontak.html           Kontak
├── css/
│   └── style.css         satu file gaya untuk semua halaman
├── js/
│   ├── menu.js           tombol menu di HP (dipakai semua halaman)
│   ├── data.js           fungsi bersama: ambil data, format angka, cari rekor
│   ├── pesan.js          formulir Pesan unit: ringkasan, pemeriksaan isian, kirim
│   ├── live.js           halaman Live
│   ├── sesi.js           daftar sesi
│   ├── sesi-detail.js    detail satu sesi
│   ├── rekor.js          rekor dan bandingkan sesi
│   └── kontak.js         formulir kontak
├── data/
│   ├── sesi.json         daftar sesi beserta hasil resminya
│   ├── rekaman-09.json   rekaman RaceBox sesi #09 (10 sampel per detik)
│   └── rekaman-10.json   rekaman RaceBox sesi #10
├── img/
│   ├── ikon-*.svg        ikon alur dan formulir (dari Figma)
│   ├── grafik-*.svg      grafik kecil "Yang direkam tiap run" (dari Figma)
│   ├── ilustrasi-*.svg   ilustrasi unit (dari Figma, pengganti foto produk)
│   ├── jejak-*.svg       jejak GPS asli Sirkuit ITS untuk hero, rekor, dan lokasi
│   ├── kurva-kecepatan.svg  grafik di kartu Live beranda
│   ├── gerigi.svg        gerigi tepi struk
│   ├── lintasan.svg      jejak GPS untuk peta di halaman Live
│   ├── ikon.png          ikon di tab browser
│   └── og-image.png      gambar pratinjau saat tautan dibagikan
├── README.md
└── AI-LOG.md             catatan penggunaan AI
```

## Menjalankan di komputer sendiri

Data sesi diambil dengan `fetch()`, jadi halaman harus dibuka lewat server lokal. Bila file dibuka langsung (klik dua kali, alamatnya `file://`), data tidak akan termuat.

Pilih salah satu cara:

1. **VS Code:** pasang ekstensi *Live Server*, klik kanan `index.html`, lalu pilih *Open with Live Server*.
2. **Python:** buka terminal di folder ini, jalankan `python -m http.server 8000`, lalu buka http://localhost:8000.

## Penjelasan singkat kode

### HTML

Semua halaman memakai kerangka yang sama:

1. `<head>` berisi judul, meta description, tag Open Graph (`og:title`, `og:image`, dan lainnya) untuk pratinjau saat tautan dibagikan di WhatsApp, lalu huruf dari Google Fonts.
2. Header berisi logo teks, menu, tautan Masuk tim, dan tombol Pesan unit. Menu halaman yang sedang dibuka diberi `aria-current="page"`.
3. `<main>` berisi isi halaman. Halaman selain beranda dibuka dengan bagian `judul-halaman`.
4. Footer berisi daftar halaman, kontak, dan lokasi. Header dan footer sama persis di semua halaman.
5. Script dimuat di akhir `<body>`: `menu.js`, lalu `data.js` (bila perlu data), lalu script khusus halaman itu.

### CSS (`css/style.css`)

File dibagi menjadi 13 bagian bernomor, dari warna sampai halaman Kontak.

- **Warna dan huruf** disimpan sebagai variabel di `:root` dengan nama yang sama dengan Figma, misalnya `--oranye`, `--aspal-900`, dan `--beton-200`. Huruf teks memakai Archivo, huruf judul memakai Big Shoulders Display.
- **Kelas latar** (`latar-oranye`, `latar-gelap`, `latar-beton`, `latar-terang`) mengatur warna latar sekaligus warna teks redup, warna aksen, dan warna garis fokus di dalamnya. Komponen yang sama jadi otomatis cocok di latar mana pun.
- **Mobile first:** aturan dasar untuk HP. Aturan layar lebar ditulis tepat di bawah komponennya, di dalam `@media (min-width: 1024px)` (beberapa memakai 600 px untuk tablet).
- **Komponen bersama** dipakai di banyak halaman: `tombol`, `kartu-live`, `struk` (kartu bergerigi untuk hasil sesi dan rekor), `tabel-banding`, `daftar-kontak`, dan `isian` formulir.
- Isian formulir yang salah diberi tepi merah lewat selector `[aria-invalid="true"]`.

### JavaScript

- **`data.js`** dimuat lebih dulu karena berisi fungsi yang dipakai banyak halaman:
  - `ambilJson()`: mengambil file JSON dengan `fetch` dan memberi pesan error yang mudah dipahami.
  - `formatAngka()`: menulis angka dengan koma, misalnya `17.78` menjadi `17,78`.
  - `cariRekor()`: mencari nilai terbaik.
  - `UKURAN`: daftar ukuran yang ditampilkan (60 ft, 100 m, 200 m, 400 m, 0–100 km/j, kecepatan puncak).
- **`live.js`** (fitur khas untuk mitra):
  1. Membaca `?sesi=` dari alamat halaman, lalu memuat `data/sesi.json` dan file rekamannya.
  2. `setInterval(langkah, 1000 / rekaman.hz)` menerima satu sampel setiap 100 ms. Angka, garis grafik, titik di peta, dan garis kemajuan diubah dengan `textContent` dan `setAttribute`, tanpa memuat ulang halaman.
  3. `setInterval(periksaStatusData, 250)` menghitung sudah berapa lama sejak sampel terakhir. Lebih dari 1 detik berarti status berubah menjadi **Data tertunda**.
  4. Tombol *Simulasikan sinyal putus* menahan sampel. Saat sinyal pulih, sampel yang tertahan dikirim sekaligus (data susulan), sama seperti cara kerja modul 4G asli.
  5. Waktu 60 ft, 100 m, 200 m, dan 400 m di menara waktu dihitung dengan interpolasi linear di antara dua sampel.
- **`sesi.js`, `sesi-detail.js`, `rekor.js`** membaca `data/sesi.json`, lalu membuat baris struk dan tabel dengan *template string* dan `map().join('')`.
- **`pesan.js`**:
  - `DAFTAR_UNIT` berisi nama, harga, dan satuan tiap unit. Ringkasan (harga × jumlah) diperbarui setiap kali unit atau jumlah berubah.
  - Objek `ATURAN` berisi aturan isian wajib. Bila ada yang salah, muncul kotak "Ada 2 isian yang perlu diperbaiki" berisi tautan ke isiannya, dan pesan error di bawah tiap isian.
  - Ada dua tombol kirim. `event.submitter.value` menentukan pesan dibuka di WhatsApp (`https://wa.me/...?text=`) atau di aplikasi email (`mailto:`).
- **`kontak.js`** memakai pola yang sama dengan `pesan.js`, tetapi fokus langsung pindah ke isian salah yang pertama.
- Kedua formulir tidak mengirim data ke server dan tidak menyimpan apa pun.

## Data

### `data/sesi.json`

Daftar sesi, urut dari yang terbaru.

```json
{
  "id": "09",
  "nama": "Sesi #09",
  "jenis": "Drag 400 m",
  "tanggal": "2026-10-31",
  "sumber": "RaceBox",
  "catatan": "Waktu 0–100 km/j dihitung oleh TrackIQ dari data RaceBox.",
  "rekaman": "data/rekaman-09.json",
  "hasil": {
    "waktu60ft": 2.565, "waktu100m": 6.616, "waktu200m": 10.314,
    "waktu400m": 17.78, "nolKeSeratus": 8.27, "kecepatanPuncak": 111.2
  }
}
```

`tanggal` boleh `null` bila belum diketahui; website menulis "Tanggal menyusul".

### `data/rekaman-09.json`

```json
{ "sesi": "09", "hz": 10, "mulai": 9,
  "kolom": ["kecepatan (km/j)", "jarak (m)", "x di peta", "y di peta"],
  "sampel": [[0.2, 0, 568.8, 42.9], ...] }
```

- `hz`: jumlah sampel per detik.
- `mulai`: urutan sampel saat run dimulai (waktu run 0 detik).
- `x` dan `y`: posisi di gambar `img/lintasan.svg` (ukuran 695 × 142), sama seperti di website lama.

### Menambah sesi baru

1. Simpan rekamannya sebagai `data/rekaman-XX.json` dengan format di atas.
2. Tambahkan data sesinya di bagian paling atas `data/sesi.json`.
3. Selesai. Halaman Sesi, Rekor, dan pilihan sesi di Live ikut berubah sendiri. Struk dan peta di beranda masih ditulis langsung di `index.html`, jadi perlu diganti manual bila rekornya berubah.

## Kesesuaian dengan proposal

| Butir proposal | Bukti di website |
|---|---|
| D1: Beranda, Live, Cara kerja, Sesi (daftar, detail, putar ulang), Rekor dan bandingkan sesi, Masuk tim, Kontak | Tabel halaman di atas. Masuk tim membuka login asli di trackiqits.com |
| Revisi desain Figma: Produk dan Pesan unit | `produk.html`, `pesan.html`, `js/pesan.js` |
| D2: rapi di 360 px tanpa geser ke samping | CSS *mobile first*, sudah diuji di lebar 320, 360, 768, 1024, 1280, dan 1440 px |
| D2: halaman kontak dengan WhatsApp dan peta | `kontak.html`, juga bagian lokasi di `pesan.html` |
| D2: SEO dasar | Setiap halaman punya `<title>`, meta description, `alt` pada gambar, dan `og:image` |
| D2: formulir dengan pesan error di halaman | `pesan.html` dengan `js/pesan.js`, dan `kontak.html` dengan `js/kontak.js` |
| D2: konten asli mitra | Rekaman RaceBox sesi #09 dan #10, jejak GPS lintasan, alamat, dan teks dari trackiqits.com |
| D2: online di tautan HTTPS | GitHub Pages |
| D3: Live berubah tanpa reload dan menampilkan "Data tertunda" | `live.html` dan `js/live.js` |
| E: hanya HTML, CSS, JS; pembayaran tidak di website; formulir tidak menyimpan data | Tanpa framework dan server. Formulir hanya merangkai pesan WhatsApp atau email |
| I: catatan penggunaan AI | `AI-LOG.md` |

## Pembagian penjelasan saat presentasi

| Bagian | File |
|---|---|
| Tampilan dan halaman statis | `css/style.css`, `index.html`, `produk.html`, `cara-kerja.html`, tag SEO di `<head>`, `js/menu.js` |
| Fitur dinamis | `js/data.js`, `js/live.js`, `js/sesi.js`, `js/sesi-detail.js`, `js/rekor.js`, folder `data/` |
| Formulir dan deploy | `pesan.html`, `js/pesan.js`, `kontak.html`, `js/kontak.js`, GitHub Pages |

## Catatan untuk mitra

- Nomor WhatsApp 0881-3373-340 diambil dari lampiran proposal. Di Figma tertulis 0881-3373-3340, jadi mohon dikonfirmasi nomor yang benar. Nomornya ada di semua halaman (footer), di `NOMOR_WHATSAPP` dalam `js/pesan.js` dan `js/kontak.js`.
- Varian unit dan harga masih contoh, setara kisaran pasar di Indonesia. Harga ada di `produk.html`, `index.html`, `pesan.html`, dan `DAFTAR_UNIT` dalam `js/pesan.js`.
- Gambar unit masih ilustrasi. Ganti dengan foto produk bila sudah ada.
- Tanggal sesi #10 belum diketahui. Isi `tanggal` di `data/sesi.json` bila sudah ada.
- Waktu 0–100 km/j dan kecepatan puncak sesi #10 dihitung dari rekaman 10 sampel per detik, bukan angka resmi RaceBox.
- Halaman Live saat ini memutar ulang rekaman. Bila modul 4G sudah mengirim data ke server, cukup ganti sumber sampel di fungsi `langkah()` pada `js/live.js`, misalnya dengan `fetch` berkala atau WebSocket. Status "Data tertunda" tetap bekerja karena hanya melihat kapan sampel terakhir datang.
- Bila website dipindah ke domain lain, ganti alamat pada tag `og:url` dan `og:image` di setiap halaman.

## Sumber konten

- Teks, jejak lintasan, dan rekaman RaceBox: website TrackIQ ITS (trackiqits.com).
- Desain, ikon, grafik kecil, dan ilustrasi unit: Figma "TrackIQ ITS - Revisi UI v2" Kelompok 7.
- Huruf Archivo dan Big Shoulders Display dari Google Fonts. Peta dari Google Maps.
