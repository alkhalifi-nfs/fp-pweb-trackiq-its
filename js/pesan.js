// ================================================================
// pesan.js: formulir di halaman Pesan unit
// 1. Unit bisa dipilih lewat alamat, misalnya pesan.html?unit=logger.
// 2. Ringkasan pesan (harga, jumlah, total) diperbarui setiap kali
//    pilihan unit atau jumlah berubah.
// 3. Saat dikirim, isian wajib diperiksa. Bila ada yang salah, muncul
//    ringkasan kesalahan di atas formulir dan pesan error di bawah isian.
// 4. Bila semua benar, isian dirangkai menjadi pesan lalu dibuka di
//    WhatsApp atau aplikasi email. Website tidak menyimpan data apa pun.
// ================================================================

const NOMOR_WHATSAPP = '628813373340'; // 0881-3373-340 ditulis dengan kode negara 62
const EMAIL_TIM = 'trackiq.stp@gmail.com';
const JUMLAH_MAKS = 10;

// Daftar unit. Kuncinya sama dengan value radio di HTML. Harga masih contoh.
const DAFTAR_UNIT = {
  logger: { nama: 'Unit logger', harga: 4900000, satuan: 'per unit' },
  lengkap: { nama: 'Unit lengkap', harga: 7500000, satuan: 'per unit' },
  paket2: { nama: 'Paket 2 unit', harga: 13500000, satuan: 'per paket' },
};

const formulir = document.querySelector('#formulir-pesan');
const inputJumlah = document.querySelector('#jumlah');
const tombolKurang = document.querySelector('#kurangi-jumlah');
const tombolTambah = document.querySelector('#tambah-jumlah');
const elRingkasanGalat = document.querySelector('#ringkasan-galat');
const elJudulGalat = document.querySelector('#judul-galat');
const elDaftarGalat = document.querySelector('#daftar-galat');
const elStatusKirim = document.querySelector('#status-kirim');
const elRingkasanUnit = document.querySelector('#ringkasan-unit');
const elRingkasanSatuan = document.querySelector('#ringkasan-satuan');
const elRingkasanHarga = document.querySelector('#ringkasan-harga');
const elRingkasanJumlah = document.querySelector('#ringkasan-jumlah');
const elRingkasanTotal = document.querySelector('#ringkasan-total');

// Aturan isian wajib. Kuncinya sama dengan atribut name di HTML.
// Fungsi menerima isi isian dan mengembalikan null bila benar.
// Bila salah, hasilnya berisi dua teks:
//   error   : pesan lengkap di bawah isian
//   ringkas : teks pendek untuk ringkasan kesalahan di atas formulir
const ATURAN = {
  nama: (isi) => {
    if (isi === '') {
      return { error: 'Isi nama lengkap agar tim tahu siapa yang memesan.', ringkas: 'Nama lengkap belum diisi' };
    }
    if (isi.length < 2) {
      return { error: 'Nama minimal 2 huruf.', ringkas: 'Nama lengkap terlalu pendek' };
    }
    return null;
  },
  email: (isi) => {
    if (isi === '') {
      return { error: 'Isi email agar tim bisa membalas. Contoh: nama@email.com', ringkas: 'Email belum diisi' };
    }
    // Pola sederhana: teks, tanda @, teks, titik, teks (tanpa spasi)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(isi)) {
      return { error: 'Alamat email belum lengkap. Contoh: nama@email.com', ringkas: 'Alamat email belum lengkap' };
    }
    return null;
  },
};


// ---------- Ringkasan pesan ----------

// Menulis angka rupiah dengan titik ribuan: 7500000 menjadi "7.500.000"
function formatRupiah(angka) {
  return angka.toLocaleString('id-ID');
}

// Jumlah selalu bilangan bulat dari 1 sampai JUMLAH_MAKS
function ambilJumlah() {
  let jumlah = parseInt(inputJumlah.value, 10);
  if (isNaN(jumlah) || jumlah < 1) {
    jumlah = 1;
  }
  if (jumlah > JUMLAH_MAKS) {
    jumlah = JUMLAH_MAKS;
  }
  return jumlah;
}

function perbaruiRingkasan() {
  const unit = DAFTAR_UNIT[formulir.elements.unit.value];
  const jumlah = ambilJumlah();
  elRingkasanUnit.textContent = unit.nama;
  elRingkasanSatuan.textContent = unit.satuan;
  elRingkasanHarga.textContent = formatRupiah(unit.harga);
  elRingkasanJumlah.textContent = jumlah;
  elRingkasanTotal.textContent = formatRupiah(unit.harga * jumlah);
}

// Tombol − dan + mengubah jumlah satu per satu
function ubahJumlah(selisih) {
  inputJumlah.value = Math.min(JUMLAH_MAKS, Math.max(1, ambilJumlah() + selisih));
  perbaruiRingkasan();
}

tombolKurang.addEventListener('click', () => ubahJumlah(-1));
tombolTambah.addEventListener('click', () => ubahJumlah(1));

// Saat isian jumlah ditinggalkan, angkanya dirapikan (misalnya kosong menjadi 1)
inputJumlah.addEventListener('change', () => {
  inputJumlah.value = ambilJumlah();
  perbaruiRingkasan();
});


// ---------- Pemeriksaan isian ----------

// Memeriksa satu isian: menulis pesan error di bawahnya dan menandai
// isian yang salah dengan aria-invalid (tepinya jadi merah lewat CSS).
// Hasilnya sama dengan hasil aturan: null bila benar.
function periksaIsian(isian) {
  const hasil = ATURAN[isian.name](isian.value.trim());
  document.querySelector('#error-' + isian.name).textContent = hasil === null ? '' : hasil.error;
  isian.setAttribute('aria-invalid', hasil !== null);
  return hasil;
}

// Menampilkan kotak "Ada 2 isian yang perlu diperbaiki" beserta tautan ke isiannya
function tampilkanRingkasanGalat(kesalahan) {
  elJudulGalat.textContent = 'Ada ' + kesalahan.length + ' isian yang perlu diperbaiki';
  elDaftarGalat.innerHTML = kesalahan.map((salah) =>
    `<li><a href="#${salah.nama}">${salah.ringkas}</a></li>`
  ).join('');
  elRingkasanGalat.hidden = false;
  elRingkasanGalat.focus(); // pembaca layar langsung membacakan ringkasan ini
}

// Klik tautan di ringkasan kesalahan: fokus pindah ke isian yang salah
elDaftarGalat.addEventListener('click', (event) => {
  const tautan = event.target.closest('a');
  if (tautan) {
    event.preventDefault();
    document.querySelector(tautan.getAttribute('href')).focus();
  }
});


// ---------- Menyusun dan mengirim pesan ----------

// Menyusun isi pesan dari formulir. \n artinya pindah baris.
function susunPesan() {
  const unit = DAFTAR_UNIT[formulir.elements.unit.value];
  const jumlah = ambilJumlah();
  const instansi = formulir.elements.instansi.value.trim();
  const catatan = formulir.elements.catatan.value.trim();

  let teks = 'Halo TrackIQ ITS, saya ingin memesan.\n\n' +
    'Unit: ' + unit.nama + '\n' +
    'Jumlah: ' + jumlah + '\n' +
    'Perkiraan total: Rp ' + formatRupiah(unit.harga * jumlah) + '\n\n' +
    'Nama: ' + formulir.elements.nama.value.trim() + '\n' +
    'Email: ' + formulir.elements.email.value.trim() + '\n';
  if (instansi !== '') {
    teks += 'Tim atau instansi: ' + instansi + '\n';
  }
  if (catatan !== '') {
    teks += '\nCatatan: ' + catatan + '\n';
  }
  return teks;
}

formulir.addEventListener('submit', (event) => {
  event.preventDefault(); // formulir tidak dikirim ke server mana pun
  elStatusKirim.innerHTML = '';

  // 1. Periksa semua isian wajib dan kumpulkan kesalahannya
  const kesalahan = [];
  for (const nama in ATURAN) {
    const hasil = periksaIsian(formulir.elements[nama]);
    if (hasil !== null) {
      kesalahan.push({ nama: nama, ringkas: hasil.ringkas });
    }
  }
  if (kesalahan.length > 0) {
    tampilkanRingkasanGalat(kesalahan);
    return;
  }
  elRingkasanGalat.hidden = true;

  // 2. Semua benar: susun pesan lalu buka aplikasi sesuai tombol yang ditekan.
  //    event.submitter adalah tombol kirim yang ditekan.
  const isiPesan = susunPesan();
  if (event.submitter.value === 'whatsapp') {
    // encodeURIComponent mengubah spasi dan baris baru agar aman di alamat (URL)
    window.open('https://wa.me/' + NOMOR_WHATSAPP + '?text=' + encodeURIComponent(isiPesan), '_blank');
    elStatusKirim.innerHTML = '<p class="pesan-berhasil">Pesan sudah disusun dan dibuka di WhatsApp. Cek isinya, lalu tekan kirim di sana.</p>';
  } else {
    const unit = DAFTAR_UNIT[formulir.elements.unit.value];
    const subjek = 'Pesanan ' + unit.nama + ' dari website';
    location.href = 'mailto:' + EMAIL_TIM + '?subject=' + encodeURIComponent(subjek) + '&body=' + encodeURIComponent(isiPesan);
    elStatusKirim.innerHTML = '<p class="pesan-berhasil">Pesan sudah disusun di aplikasi email. Bila aplikasi tidak terbuka, kirim langsung ke ' + EMAIL_TIM + '.</p>';
  }
});

// Setiap ada perubahan: perbarui ringkasan, dan periksa lagi isian yang
// sudah ditandai salah agar pesan error hilang begitu isinya benar
formulir.addEventListener('input', (event) => {
  const isian = event.target;
  if (isian.getAttribute('aria-invalid') === 'true') {
    periksaIsian(isian);
    if (formulir.querySelector('[aria-invalid="true"]') === null) {
      elRingkasanGalat.hidden = true;
    }
  }
  perbaruiRingkasan();
});


// ---------- Saat halaman dibuka ----------

// Unit dari alamat, misalnya pesan.html?unit=paket2 dari halaman Produk
// Object.hasOwn memeriksa apakah DAFTAR_UNIT punya kunci itu
const unitDariAlamat = new URLSearchParams(location.search).get('unit');
if (Object.hasOwn(DAFTAR_UNIT, unitDariAlamat)) {
  formulir.elements.unit.value = unitDariAlamat;
}
perbaruiRingkasan();
