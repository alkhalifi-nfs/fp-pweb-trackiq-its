// ================================================================
// beranda.js: mengisi "Hasil sesi terbaru" dan "Rekor lintasan"
// di beranda dari file data/sesi.json (fungsi bantu ada di data.js)
// ================================================================

// Ukuran yang rekornya ditampilkan di beranda
const REKOR_BERANDA = ['kecepatanPuncak', 'waktu60ft', 'waktu400m', 'nolKeSeratus'];

const daftarSesiTerbaru = document.querySelector('#sesi-terbaru');
const daftarRekorBeranda = document.querySelector('#rekor-beranda');

async function isiBeranda() {
  let semuaSesi;
  try {
    semuaSesi = await ambilDaftarSesi();
  } catch (error) {
    daftarSesiTerbaru.innerHTML = `<li>${error.message}</li>`;
    daftarRekorBeranda.innerHTML = `<li class="kartu">${error.message}</li>`;
    return;
  }

  // 1. Tiga sesi terbaru (sesi.json sudah urut dari yang terbaru)
  const ukuran400m = cariUkuran('waktu400m');
  daftarSesiTerbaru.innerHTML = semuaSesi.slice(0, 3).map((sesi) => `
    <li>
      <a href="sesi-detail.html?id=${sesi.id}">
        <b>${sesi.nama}</b>
        <span>${sesi.jenis} · ${formatTanggal(sesi.tanggal)}</span>
      </a>
      <strong>${tulisNilai(sesi.hasil.waktu400m, ukuran400m)}<span>waktu 400 m</span></strong>
    </li>`).join('');

  // 2. Rekor untuk tiap ukuran pilihan
  daftarRekorBeranda.innerHTML = REKOR_BERANDA.map((kunci) => {
    const ukuran = cariUkuran(kunci);
    const rekor = cariRekor(semuaSesi, ukuran);
    return `
      <li class="kartu kartu-rekor">
        <h3>${ukuran.nama}</h3>
        <strong>${tulisNilai(rekor.nilai, ukuran)}</strong>
        <span class="catatan">${rekor.sesi.nama}, ${formatTanggal(rekor.sesi.tanggal)}</span>
      </li>`;
  }).join('');
}

isiBeranda();
