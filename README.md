# TrackIQ ITS: redesain website

Redesain website [trackiqits.com](https://trackiqits.com) milik TrackIQ ITS, divisi telemetri tim riset Wiranala ITS. Dibuat oleh Kelompok 7 untuk final project mata kuliah Pemrograman Web ITS.

- **Website hasil redesain:** https://alkhalifi-nfs.github.io/fp-pweb-trackiq-its/
- **Website asli mitra:** https://trackiqits.com

Website ini hanya memakai HTML, CSS, dan JavaScript biasa: tanpa framework, tanpa proses build, dan tanpa server sendiri.

## Halaman

| Halaman | File | Isi |
|---|---|---|
| Beranda | `index.html` | Pembuka, hasil sesi terbaru, layanan untuk penonton, tim, dan sponsor, ringkasan cara kerja, rekor lintasan |
| Live | `live.html` | Kecepatan, jarak, waktu, dan posisi kendaraan berubah 10 kali per detik tanpa memuat ulang. Muncul "Data tertunda" bila data berhenti masuk |
| Sesi | `sesi.html` | Daftar semua sesi |
| Detail sesi | `sesi-detail.html?id=09` | Hasil resmi satu sesi, tombol putar ulang dan bandingkan |
| Putar ulang sesi | `live.html?sesi=10` | Rekaman sesi yang dipilih diputar di halaman Live |
| Rekor | `rekor.html` | Rekor lintasan dan perbandingan dua sesi (`rekor.html?a=10` memilih Sesi A) |
| Cara kerja | `cara-kerja.html` | Empat tahap T1–T4, isi setiap sampel data, arti ukuran drag |
| Kontak | `kontak.html` | WhatsApp, email, Instagram, peta, dan formulir yang menyusun pesan |
| Masuk tim | `masuk.html` | Formulir login tim (login asli tetap di trackiqits.com) |

## Struktur folder

```
fp-pweb-trackiq-its/
├── index.html            Beranda
├── live.html             Live
├── sesi.html             Daftar sesi
├── sesi-detail.html      Detail satu sesi
├── rekor.html            Rekor dan bandingkan sesi
├── cara-kerja.html       Cara kerja
├── kontak.html           Kontak
├── masuk.html            Masuk tim
├── css/
│   └── style.css         satu file gaya untuk semua halaman
├── js/
│   ├── menu.js           tombol Menu di HP (dipakai semua halaman)
│   ├── data.js           fungsi bersama: ambil data, format angka, cari rekor
│   ├── beranda.js        hasil sesi terbaru dan rekor di beranda
│   ├── live.js           halaman Live
│   ├── sesi.js           daftar sesi
│   ├── sesi-detail.js    detail satu sesi
│   ├── rekor.js          rekor dan bandingkan sesi
│   ├── kontak.js         pemeriksaan formulir kontak dan penyusunan pesan
│   └── masuk.js          pemeriksaan formulir masuk tim
├── data/
│   ├── sesi.json         daftar sesi beserta hasil resminya
│   ├── rekaman-09.json   rekaman RaceBox sesi #09 (10 sampel per detik)
│   └── rekaman-10.json   rekaman RaceBox sesi #10
├── img/
│   ├── logo.webp         logo TrackIQ
│   ├── ikon.png          ikon di tab browser
│   ├── lintasan.svg      jejak GPS Sirkuit ITS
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

1. `<head>` berisi judul, meta description, dan tag Open Graph (`og:title`, `og:image`, dan lainnya) untuk pratinjau saat tautan dibagikan di WhatsApp.
2. Header berisi logo dan menu. Menu halaman yang sedang dibuka diberi `aria-current="page"`.
3. `<main>` berisi isi halaman.
4. Footer berisi alamat dan kontak.
5. Script dimuat di akhir `<body>`: `menu.js`, lalu `data.js` (bila perlu data), lalu script khusus halaman itu.

### CSS (`css/style.css`)

- Ditulis untuk HP dulu (*mobile first*). Aturan untuk layar lebar dikumpulkan di bagian akhir, di dalam `@media (min-width: 900px)`.
- Warna disimpan sebagai variabel di `:root`, misalnya `--merah` dan `--ungu`.
- Daftar kartu memakai `grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr))`. Di HP hasilnya satu kolom, di layar lebar kolomnya bertambah sendiri. Aturan ini yang membuat halaman tetap rapi di lebar 360 px tanpa geser ke samping.
- Isian formulir yang salah diberi tepi merah lewat selector `[aria-invalid="true"]`.

### JavaScript

- **`data.js`** dimuat lebih dulu karena berisi fungsi yang dipakai banyak halaman:
  - `ambilJson()`: mengambil file JSON dengan `fetch` dan memberi pesan error yang mudah dipahami.
  - `formatAngka()`: menulis angka dengan koma, misalnya `17.78` menjadi `17,78`.
  - `cariRekor()`: mencari nilai terbaik.
  - `UKURAN`: daftar ukuran yang ditampilkan (60 ft, 100 m, 200 m, 400 m, 0–100 km/j, kecepatan puncak).
- **`live.js`** (fitur khas untuk mitra):
  1. Membaca `?sesi=` dari alamat halaman, lalu memuat `data/sesi.json` dan file rekamannya.
  2. `setInterval(langkah, 1000 / rekaman.hz)` menerima satu sampel setiap 100 ms. Angka, titik di peta, dan garis kemajuan diubah dengan `textContent` dan `setAttribute`, tanpa memuat ulang halaman.
  3. `setInterval(periksaStatusData, 250)` menghitung sudah berapa lama sejak sampel terakhir. Lebih dari 1 detik berarti status berubah menjadi **Data tertunda**.
  4. Tombol *Simulasikan sinyal putus* menahan sampel. Saat sinyal pulih, sampel yang tertahan dikirim sekaligus (data susulan), sama seperti cara kerja modul 4G asli.
  5. Waktu 60 ft, 100 m, 200 m, dan 400 m di menara waktu dihitung dengan interpolasi linear di antara dua sampel.
- **`sesi.js`, `sesi-detail.js`, `rekor.js`** membaca `data/sesi.json`, lalu membuat kartu dengan *template string* dan `map().join('')`.
- **`kontak.js` dan `masuk.js`** memakai pola yang sama:
  - Objek `ATURAN` berisi aturan setiap isian.
  - Fungsi `periksaIsian()` menulis pesan error di bawah isian dan memberi `aria-invalid`.
  - Saat formulir dikirim, `event.preventDefault()` menahannya, semua isian diperiksa, dan fokus pindah ke isian salah yang pertama.
  - Formulir kontak tidak mengirim data ke server: pesan disusun lalu dibuka di WhatsApp (`https://wa.me/...?text=`) atau di aplikasi email (`mailto:`).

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
3. Selesai. Beranda, Sesi, Rekor, dan pilihan sesi di Live ikut berubah sendiri.

## Kesesuaian dengan proposal

| Butir proposal | Bukti di website |
|---|---|
| D1: Beranda, Live, Cara kerja, Sesi (daftar, detail, putar ulang), Rekor dan bandingkan sesi, Masuk tim, Kontak | Tabel halaman di atas |
| D2: rapi di 360 px tanpa geser ke samping | CSS *mobile first* dan grid `auto-fit`, sudah diuji di lebar 360 px |
| D2: halaman kontak dengan WhatsApp dan peta | `kontak.html` |
| D2: SEO dasar | Setiap halaman punya `<title>`, meta description, `alt` pada gambar, dan `og:image` |
| D2: satu formulir dengan pesan error di halaman | `kontak.html` dan `js/kontak.js` (juga `masuk.html`) |
| D2: konten asli mitra | Rekaman RaceBox sesi #09 dan #10, jejak GPS lintasan, logo, alamat, dan teks dari trackiqits.com |
| D2: online di tautan HTTPS | GitHub Pages |
| D3: Live berubah tanpa reload dan menampilkan "Data tertunda" | `live.html` dan `js/live.js` |
| E: hanya HTML, CSS, JS; formulir tidak menyimpan data | Tanpa framework dan server; formulir hanya menyusun pesan WhatsApp atau email |
| I: catatan penggunaan AI | `AI-LOG.md` |

## Pembagian penjelasan saat presentasi

| Bagian | File |
|---|---|
| Tampilan dan halaman statis | `css/style.css`, `index.html`, `cara-kerja.html`, tag SEO di `<head>`, `js/menu.js` |
| Fitur dinamis | `js/data.js`, `js/beranda.js`, `js/live.js`, `js/sesi.js`, `js/sesi-detail.js`, `js/rekor.js`, folder `data/` |
| Kontak, masuk tim, dan deploy | `kontak.html`, `js/kontak.js`, `masuk.html`, `js/masuk.js`, GitHub Pages |

## Catatan untuk mitra

- Nomor WhatsApp 0881-3373-340 diambil dari lampiran proposal. Mohon dikonfirmasi sebelum dipakai publik. Nomornya ada di `kontak.html` dan di `NOMOR_WHATSAPP` dalam `js/kontak.js`.
- Tanggal sesi #10 belum diketahui. Isi `tanggal` di `data/sesi.json` bila sudah ada.
- Waktu 0–100 km/j dan kecepatan puncak sesi #10 dihitung dari rekaman 10 sampel per detik, bukan angka resmi RaceBox.
- Halaman Live saat ini memutar ulang rekaman. Bila modul 4G sudah mengirim data ke server, cukup ganti sumber sampel di fungsi `langkah()` pada `js/live.js`, misalnya dengan `fetch` berkala atau WebSocket. Status "Data tertunda" tetap bekerja karena hanya melihat kapan sampel terakhir datang.
- Login tim tetap diproses di trackiqits.com. Formulir di `masuk.html` sudah memakai `action="/api/masuk"` seperti website asli.
- Bila website dipindah ke domain lain, ganti alamat pada tag `og:url` dan `og:image` di setiap halaman.

## Sumber konten

- Logo, teks, jejak lintasan, dan rekaman RaceBox: website TrackIQ ITS (trackiqits.com).
- Huruf Saira dari Google Fonts. Peta dari Google Maps.
