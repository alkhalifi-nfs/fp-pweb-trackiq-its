// ================================================================
// rekor.js: halaman Rekor
// 1. Rekor lintasan: nilai terbaik setiap ukuran dari semua sesi,
//    ditampilkan sebagai baris-baris struk.
// 2. Bandingkan dua sesi: setiap kali Sesi A atau Sesi B diganti,
//    tabel selisihnya dihitung ulang tanpa memuat ulang halaman.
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
    elDaftarRekor.innerHTML = `<p>${error.message}</p>`;
    return;
  }

  tampilkanRekor();
  isiPilihanSesi();
  tampilkanPerbandingan();

  pilihanSesiA.addEventListener('change', tampilkanPerbandingan);
  pilihanSesiB.addEventListener('change', tampilkanPerbandingan);
}


// ---------- 1. Rekor lintasan ----------

// Satu baris struk per ukuran: nama, sesi pemegang rekor, lalu angkanya
function tampilkanRekor() {
  elDaftarRekor.innerHTML = UKURAN.map((ukuran) => {
    const rekor = cariRekor(semuaSesi, ukuran);
    return `
      <div class="struk-baris">
        <dt>${ukuran.nama} <span class="catatan"><a href="sesi-detail.html?id=${rekor.sesi.id}">${rekor.sesi.nama}</a>, ${formatTanggal(rekor.sesi.tanggal)}</span></dt>
        <dd class="struk-nilai"><b class="angka-l">${formatAngka(rekor.nilai, ukuran.desimal)}</b> <span class="struk-satuan">${ukuran.satuan}</span></dd>
      </div>`;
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

// Menampilkan nilai kedua sesi berdampingan dalam tabel.
// Nilai yang lebih bagus diberi kelas "unggul" (oranye), dan
// selisihnya ditulis kecil di bawah nama ukuran.
function tampilkanPerbandingan() {
  const sesiA = cariSesi(semuaSesi, pilihanSesiA.value);
  const sesiB = cariSesi(semuaSesi, pilihanSesiB.value);

  const baris = UKURAN.map((ukuran) => {
    const nilaiA = sesiA.hasil[ukuran.kunci];
    const nilaiB = sesiB.hasil[ukuran.kunci];
    const selisih = tulisNilai(Math.abs(nilaiA - nilaiB), ukuran);
    const aUnggul = lebihBagus(nilaiA, nilaiB, ukuran);
    const bUnggul = lebihBagus(nilaiB, nilaiA, ukuran);

    let teksUnggul = 'Hasilnya sama';
    if (aUnggul) {
      teksUnggul = sesiA.nama + ' unggul ' + selisih;
    } else if (bUnggul) {
      teksUnggul = sesiB.nama + ' unggul ' + selisih;
    }

    return `
      <tr>
        <th scope="row">${ukuran.nama} <span class="catatan">${teksUnggul}</span></th>
        <td class="angka-tabel${aUnggul ? ' unggul' : ''}">${tulisNilai(nilaiA, ukuran)}</td>
        <td class="angka-tabel${bUnggul ? ' unggul' : ''}">${tulisNilai(nilaiB, ukuran)}</td>
      </tr>`;
  }).join('');

  elHasilBanding.innerHTML = `
    <table class="tabel-banding">
      <caption class="tersembunyi">Perbandingan ${sesiA.nama} dan ${sesiB.nama}</caption>
      <thead>
        <tr>
          <td></td>
          <th scope="col"><span class="tabel-nama">A · ${sesiA.nama}</span></th>
          <th scope="col"><span class="tabel-nama">B · ${sesiB.nama}</span></th>
        </tr>
      </thead>
      <tbody>${baris}</tbody>
    </table>`;
}

mulai();
