// ================================================================
// sesi.js: halaman Sesi, berisi daftar semua sesi
// Data diambil dari data/sesi.json (fungsinya ada di data.js).
// Setiap sesi ditampilkan sebagai struk, seperti struk di beranda.
// ================================================================

const elDaftarSesi = document.querySelector('#daftar-sesi');

// Satu baris struk: nama ukuran di kiri, angka dan satuan di kanan
function barisStruk(ukuran, nilai) {
  return `
    <div class="struk-baris">
      <dt>${ukuran.nama}</dt>
      <dd class="struk-nilai"><b class="angka-l">${formatAngka(nilai, ukuran.desimal)}</b> <span class="struk-satuan">${ukuran.satuan}</span></dd>
    </div>`;
}

async function tampilkanDaftarSesi() {
  let semuaSesi;
  try {
    semuaSesi = await ambilDaftarSesi();
  } catch (error) {
    elDaftarSesi.innerHTML = `<li>${error.message}</li>`;
    return;
  }

  // Dua angka yang diringkas di setiap struk
  const ukuran400m = cariUkuran('waktu400m');
  const ukuranPuncak = cariUkuran('kecepatanPuncak');

  // Satu struk untuk setiap sesi.
  // Teks dengan kelas "tersembunyi" hanya dibacakan pembaca layar,
  // agar tombol "Lihat detail" di tiap struk bisa dibedakan.
  elDaftarSesi.innerHTML = semuaSesi.map((sesi) => `
    <li class="struk">
      <div class="struk-kepala">
        <p class="struk-merek">TrackIQ ITS</p>
        <h2 class="lencana">${sesi.nama}</h2>
      </div>
      <p class="struk-info"><b>${formatTanggal(sesi.tanggal)}</b> <span class="catatan">${sesi.jenis} · Data ${sesi.sumber}</span></p>
      <dl>
        ${barisStruk(ukuran400m, sesi.hasil.waktu400m)}
        ${barisStruk(ukuranPuncak, sesi.hasil.kecepatanPuncak)}
      </dl>
      <div class="deretan-tombol">
        <a class="tombol" href="sesi-detail.html?id=${sesi.id}">Lihat detail<span class="tersembunyi"> ${sesi.nama}</span></a>
        <a class="tombol tombol-garis" href="live.html?sesi=${sesi.id}">Putar ulang<span class="tersembunyi"> ${sesi.nama}</span></a>
      </div>
    </li>
  `).join('');
}

tampilkanDaftarSesi();
