// ================================================================
// data.js: fungsi bersama untuk halaman yang memakai data sesi
// Dipakai oleh beranda.js, sesi.js, sesi-detail.js, rekor.js, dan
// live.js. File ini harus dimuat lebih dulu daripada file-file itu.
// ================================================================

// Ukuran hasil sesi yang ditampilkan di website.
// "kunci" sama dengan nama data di data/sesi.json.
// "lebihBaik": "kecil" berarti makin kecil makin bagus (waktu),
//              "besar" berarti makin besar makin bagus (kecepatan).
const UKURAN = [
  { kunci: 'waktu60ft', nama: '60 ft dari diam', satuan: 's', desimal: 2, lebihBaik: 'kecil' },
  { kunci: 'waktu100m', nama: '100 m dari diam', satuan: 's', desimal: 2, lebihBaik: 'kecil' },
  { kunci: 'waktu200m', nama: '200 m dari diam', satuan: 's', desimal: 2, lebihBaik: 'kecil' },
  { kunci: 'waktu400m', nama: '400 m dari diam', satuan: 's', desimal: 2, lebihBaik: 'kecil' },
  { kunci: 'nolKeSeratus', nama: '0–100 km/j', satuan: 's', desimal: 2, lebihBaik: 'kecil' },
  { kunci: 'kecepatanPuncak', nama: 'Kecepatan puncak', satuan: 'km/j', desimal: 1, lebihBaik: 'besar' },
];

// Mengambil file JSON dari folder data. Bila gagal, pesan error
// dibuat mudah dipahami pengunjung, detailnya ditulis di console.
async function ambilJson(alamat) {
  try {
    const respons = await fetch(alamat);
    if (!respons.ok) {
      throw new Error('Kode status ' + respons.status);
    }
    return await respons.json();
  } catch (error) {
    console.error('Gagal memuat', alamat, error);
    throw new Error('Data belum bisa dimuat. Coba muat ulang halaman.');
  }
}

// Daftar semua sesi yang dibuka tim (urut dari yang terbaru)
function ambilDaftarSesi() {
  return ambilJson('data/sesi.json');
}

// Mencari satu sesi berdasarkan id, misalnya "09"
function cariSesi(semuaSesi, id) {
  return semuaSesi.find((sesi) => sesi.id === id);
}

// Mencari data ukuran berdasarkan kuncinya, misalnya "waktu400m"
function cariUkuran(kunci) {
  return UKURAN.find((ukuran) => ukuran.kunci === kunci);
}

// Menulis angka dengan koma desimal: formatAngka(17.784, 2) menjadi "17,78"
// toFixed() membulatkan ke sekian angka di belakang koma,
// lalu titik diganti koma sesuai penulisan angka di Indonesia.
function formatAngka(angka, desimal) {
  return angka.toFixed(desimal).replace('.', ',');
}

// Menulis nilai beserta satuannya: "17,78 s" atau "111,2 km/j"
function tulisNilai(nilai, ukuran) {
  return formatAngka(nilai, ukuran.desimal) + ' ' + ukuran.satuan;
}

// Menulis tanggal: "2026-10-31" menjadi "31 Oktober 2026"
function formatTanggal(tanggal) {
  if (!tanggal) {
    return 'Tanggal menyusul';
  }
  return new Date(tanggal + 'T00:00:00').toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// true bila nilaiA lebih bagus daripada nilaiB untuk ukuran ini
function lebihBagus(nilaiA, nilaiB, ukuran) {
  if (ukuran.lebihBaik === 'kecil') {
    return nilaiA < nilaiB;
  }
  return nilaiA > nilaiB;
}

// Mencari rekor (nilai terbaik) satu ukuran dari semua sesi.
// Hasilnya: { nilai: 17.78, sesi: {...data sesi pemegang rekor...} }
function cariRekor(semuaSesi, ukuran) {
  let rekor = null;
  for (const sesi of semuaSesi) {
    const nilai = sesi.hasil[ukuran.kunci];
    if (rekor === null || lebihBagus(nilai, rekor.nilai, ukuran)) {
      rekor = { nilai: nilai, sesi: sesi };
    }
  }
  return rekor;
}
