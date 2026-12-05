// ================================================================
// rekor.js: halaman Rekor
// 1. Rekor lintasan: nilai terbaik setiap ukuran dari semua sesi.
// 2. Bandingkan dua sesi: setiap kali Sesi A atau Sesi B diganti,
//    selisihnya dihitung ulang tanpa memuat ulang halaman.
// Alamat rekor.html?a=10 membuat Sesi A langsung berisi sesi #10.
// ================================================================

const elDaftarRekor = document.querySelector('#daftar-rekor');
const pilihanSesiA = document.querySelector('#sesi-a');
const pilihanSesiB = document.querySelector('#sesi-b');
const elHasilBanding = document.querySelector('#hasil-banding');

let semuaSesi = [];

async function mulai() {
  try {
    semuaSesi = await ambilDaftarSesi();
  } catch (error) {
    elDaftarRekor.innerHTML = `<li class="kartu">${error.message}</li>`;
    return;
  }

  tampilkanRekor();
  isiPilihanSesi();
  tampilkanPerbandingan();

  pilihanSesiA.addEventListener('change', tampilkanPerbandingan);
  pilihanSesiB.addEventListener('change', tampilkanPerbandingan);
}


// ---------- 1. Rekor lintasan ----------

function tampilkanRekor() {
  elDaftarRekor.innerHTML = UKURAN.map((ukuran) => {
    const rekor = cariRekor(semuaSesi, ukuran);
    return `
      <li class="kartu kartu-rekor">
        <h2 class="judul-kecil">${ukuran.nama}</h2>
        <strong>${tulisNilai(rekor.nilai, ukuran)}</strong>
        <p class="catatan"><a href="sesi-detail.html?id=${rekor.sesi.id}">${rekor.sesi.nama}</a>, ${formatTanggal(rekor.sesi.tanggal)}</p>
      </li>`;
  }).join('');
}


// ---------- 2. Bandingkan dua sesi ----------

// Mengisi kedua pilihan dengan semua sesi.
// Sesi A diambil dari alamat (?a=), Sesi B adalah sesi yang lain.
function isiPilihanSesi() {
  const opsi = semuaSesi.map((sesi) =>
    `<option value="${sesi.id}">${sesi.nama} · ${formatTanggal(sesi.tanggal)}</option>`
  ).join('');
  pilihanSesiA.innerHTML = opsi;
  pilihanSesiB.innerHTML = opsi;

  const idDariAlamat = new URLSearchParams(location.search).get('a');
  const sesiA = cariSesi(semuaSesi, idDariAlamat) || semuaSesi[0];
  const sesiB = semuaSesi.find((sesi) => sesi.id !== sesiA.id) || sesiA;
  pilihanSesiA.value = sesiA.id;
  pilihanSesiB.value = sesiB.id;
}

// Menampilkan nilai kedua sesi berdampingan beserta siapa yang unggul
function tampilkanPerbandingan() {
  const sesiA = cariSesi(semuaSesi, pilihanSesiA.value);
  const sesiB = cariSesi(semuaSesi, pilihanSesiB.value);

  elHasilBanding.innerHTML = UKURAN.map((ukuran) => {
    const nilaiA = sesiA.hasil[ukuran.kunci];
    const nilaiB = sesiB.hasil[ukuran.kunci];
    const selisih = tulisNilai(Math.abs(nilaiA - nilaiB), ukuran);

    let teksUnggul = 'Hasilnya sama';
    if (lebihBagus(nilaiA, nilaiB, ukuran)) {
      teksUnggul = sesiA.nama + ' unggul ' + selisih;
    } else if (lebihBagus(nilaiB, nilaiA, ukuran)) {
      teksUnggul = sesiB.nama + ' unggul ' + selisih;
    }

    return `
      <li class="kartu">
        <h3 class="judul-kecil">${ukuran.nama}</h3>
        <dl class="angka">
          <div>
            <dt>A · ${sesiA.nama}</dt>
            <dd>${tulisNilai(nilaiA, ukuran)}</dd>
          </div>
          <div>
            <dt>B · ${sesiB.nama}</dt>
            <dd>${tulisNilai(nilaiB, ukuran)}</dd>
          </div>
        </dl>
        <p class="unggul">${teksUnggul}</p>
      </li>`;
  }).join('');
}

mulai();
