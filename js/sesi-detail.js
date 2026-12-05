// ================================================================
// sesi-detail.js: halaman detail satu sesi
// Sesi dipilih lewat alamat halaman, misalnya sesi-detail.html?id=09
// ================================================================

const elNamaSesi = document.querySelector('#nama-sesi');
const elInfoSesi = document.querySelector('#info-sesi');
const elAksiSesi = document.querySelector('#aksi-sesi');
const elTautanPutar = document.querySelector('#tautan-putar');
const elTautanBanding = document.querySelector('#tautan-banding');
const elBagianHasil = document.querySelector('#bagian-hasil');
const elLencanaSesi = document.querySelector('#lencana-sesi');
const elTanggalSesi = document.querySelector('#tanggal-sesi');
const elHasilSesi = document.querySelector('#hasil-sesi');
const elCatatanSesi = document.querySelector('#catatan-sesi');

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

  // Bagian atas: nama, jenis, tanggal, dan tombol
  document.title = sesi.nama + ' · TrackIQ ITS';
  elNamaSesi.textContent = sesi.nama;
  elInfoSesi.textContent = sesi.jenis + ' · ' + formatTanggal(sesi.tanggal) + ' · Data ' + sesi.sumber;
  elTautanPutar.href = 'live.html?sesi=' + sesi.id;
  elTautanBanding.href = 'rekor.html?a=' + sesi.id + '#judul-banding';
  elAksiSesi.hidden = false;

  // Struk hasil resmi: satu baris untuk setiap ukuran.
  // Nilai yang menjadi rekor lintasan diberi label "Rekor lintasan".
  elLencanaSesi.textContent = sesi.nama;
  elTanggalSesi.textContent = formatTanggal(sesi.tanggal);
  elCatatanSesi.textContent = sesi.catatan;
  elHasilSesi.innerHTML = UKURAN.map((ukuran) => {
    const nilai = sesi.hasil[ukuran.kunci];
    const pegangRekor = cariRekor(semuaSesi, ukuran).sesi.id === sesi.id;
    const labelRekor = pegangRekor ? '<span class="lencana-rekor">Rekor lintasan</span>' : '';
    return `
      <div class="struk-baris">
        <dt>${ukuran.nama} ${labelRekor}</dt>
        <dd class="struk-nilai"><b class="angka-l">${formatAngka(nilai, ukuran.desimal)}</b> <span class="struk-satuan">${ukuran.satuan}</span></dd>
      </div>`;
  }).join('');
}

tampilkanDetailSesi();
