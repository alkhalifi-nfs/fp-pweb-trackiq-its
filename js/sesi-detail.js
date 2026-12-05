// ================================================================
// sesi-detail.js: halaman detail satu sesi
// Sesi dipilih lewat alamat halaman, misalnya sesi-detail.html?id=09
// ================================================================

const elJenisSesi = document.querySelector('#jenis-sesi');
const elNamaSesi = document.querySelector('#nama-sesi');
const elInfoSesi = document.querySelector('#info-sesi');
const elAksiSesi = document.querySelector('#aksi-sesi');
const elTautanPutar = document.querySelector('#tautan-putar');
const elTautanBanding = document.querySelector('#tautan-banding');
const elBagianHasil = document.querySelector('#bagian-hasil');
const elCatatanSesi = document.querySelector('#catatan-sesi');
const elHasilSesi = document.querySelector('#hasil-sesi');

async function tampilkanDetailSesi() {
  const id = new URLSearchParams(location.search).get('id');

  let semuaSesi;
  try {
    semuaSesi = await ambilDaftarSesi();
  } catch (error) {
    elNamaSesi.textContent = 'Data belum bisa dimuat';
    elInfoSesi.textContent = error.message;
    elBagianHasil.hidden = true;
    return;
  }

  // Alamat tanpa id atau dengan id yang tidak ada
  const sesi = cariSesi(semuaSesi, id);
  if (!sesi) {
    elNamaSesi.textContent = 'Sesi tidak ditemukan';
    elInfoSesi.innerHTML = 'Alamat ini tidak cocok dengan sesi mana pun. Pilih sesi dari <a href="sesi.html">daftar sesi</a>.';
    elBagianHasil.hidden = true;
    return;
  }

  // Bagian atas: nama, tanggal, dan tombol
  document.title = sesi.nama + ' · TrackIQ ITS';
  elJenisSesi.textContent = sesi.jenis;
  elNamaSesi.textContent = sesi.nama;
  elInfoSesi.textContent = formatTanggal(sesi.tanggal) + ' · Data ' + sesi.sumber;
  elTautanPutar.href = 'live.html?sesi=' + sesi.id;
  elTautanBanding.href = 'rekor.html?a=' + sesi.id;
  elAksiSesi.hidden = false;

  // Hasil resmi: satu kartu untuk setiap ukuran.
  // Nilai yang menjadi rekor lintasan diberi kelas "rekor" (angka ungu).
  elCatatanSesi.textContent = sesi.catatan;
  elHasilSesi.innerHTML = UKURAN.map((ukuran) => {
    const nilai = sesi.hasil[ukuran.kunci];
    const pegangRekor = cariRekor(semuaSesi, ukuran).sesi.id === sesi.id;
    return `
      <li class="kartu kartu-hasil${pegangRekor ? ' rekor' : ''}">
        <h3 class="judul-kecil">${ukuran.nama}</h3>
        <strong>${tulisNilai(nilai, ukuran)}</strong>
        ${pegangRekor ? '<p class="label label-ungu">Rekor lintasan</p>' : ''}
      </li>`;
  }).join('');
}

tampilkanDetailSesi();
