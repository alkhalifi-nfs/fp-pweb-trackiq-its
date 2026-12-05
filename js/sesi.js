// ================================================================
// sesi.js: halaman Sesi, berisi daftar semua sesi
// Data diambil dari data/sesi.json (fungsinya ada di data.js).
// ================================================================

const elDaftarSesi = document.querySelector('#daftar-sesi');

async function tampilkanDaftarSesi() {
  let semuaSesi;
  try {
    semuaSesi = await ambilDaftarSesi();
  } catch (error) {
    elDaftarSesi.innerHTML = `<li class="kartu">${error.message}</li>`;
    return;
  }

  // Dua angka yang diringkas di setiap kartu
  const ukuran400m = cariUkuran('waktu400m');
  const ukuranPuncak = cariUkuran('kecepatanPuncak');

  // Satu kartu untuk setiap sesi.
  // Teks dengan kelas "tersembunyi" hanya dibacakan pembaca layar,
  // agar tombol "Lihat detail" di tiap kartu bisa dibedakan.
  elDaftarSesi.innerHTML = semuaSesi.map((sesi) => `
    <li class="kartu kartu-sesi">
      <p class="label">${sesi.jenis}</p>
      <h2 class="judul-kecil">${sesi.nama}</h2>
      <p class="catatan">${formatTanggal(sesi.tanggal)} · Data ${sesi.sumber}</p>
      <dl class="angka">
        <div>
          <dt>${ukuran400m.nama}</dt>
          <dd>${tulisNilai(sesi.hasil.waktu400m, ukuran400m)}</dd>
        </div>
        <div>
          <dt>${ukuranPuncak.nama}</dt>
          <dd>${tulisNilai(sesi.hasil.kecepatanPuncak, ukuranPuncak)}</dd>
        </div>
      </dl>
      <div class="deretan-tombol">
        <a class="tombol" href="sesi-detail.html?id=${sesi.id}">Lihat detail<span class="tersembunyi"> ${sesi.nama}</span></a>
        <a class="tombol tombol-merah" href="live.html?sesi=${sesi.id}">Putar ulang<span class="tersembunyi"> ${sesi.nama}</span></a>
      </div>
    </li>
  `).join('');
}

tampilkanDaftarSesi();
