// ================================================================
// live.js: halaman Live (fitur khas untuk mitra)
//
// Alur singkat:
// 1. Baca sesi yang dipilih dari alamat halaman, misalnya
//    live.html?sesi=10. Tanpa ?sesi= yang diputar sesi #09.
// 2. Ambil data sesi (data/sesi.json) dan rekamannya
//    (misalnya data/rekaman-09.json).
// 3. Setiap 1/10 detik terima satu sampel, lalu perbarui angka
//    kecepatan, jarak, waktu, grafik, dan titik di peta TANPA memuat
//    ulang halaman.
// 4. Setiap 1/4 detik periksa: bila lebih dari 1 detik tidak ada
//    sampel baru, tampilkan keterangan "Data tertunda".
//
// Catatan: modul 4G belum mengirim data langsung, jadi untuk
// sementara sampel diambil dari rekaman asli RaceBox dengan
// kecepatan nyata (10 sampel per detik).
// ================================================================

const SESI_BAWAAN = '09';   // sesi yang diputar bila alamat tidak memilih sesi
const BATAS_TERTUNDA = 1;   // detik tanpa data sebelum dianggap tertunda
const JARAK_FINIS = 400;    // meter, panjang garis kemajuan

// Titik pencatatan waktu (jarak dalam meter, 60 ft = 18,288 m)
const GARIS_WAKTU = [
  { nama: '60 ft', jarak: 18.288 },
  { nama: '100 m', jarak: 100 },
  { nama: '200 m', jarak: 200 },
  { nama: '400 m', jarak: 400 },
];

// Teks untuk tiap status data
const TEKS_STATUS = {
  stabil: {
    judul: 'Sinyal stabil',
    keterangan: 'Data masuk tiap 100 ms dari modul di kendaraan.',
  },
  tertunda: {
    judul: 'Data tertunda',
    keterangan: 'Sinyal 4G sedang putus. Modul menahan data dan akan mengirimnya menyusul.',
  },
  dijeda: {
    judul: 'Dijeda',
    keterangan: 'Tekan Lanjutkan untuk meneruskan pemutaran.',
  },
  selesai: {
    judul: 'Run selesai',
    keterangan: 'Tekan Ulangi dari start untuk memutar dari awal.',
  },
};

// Elemen halaman yang diubah oleh skrip ini
const elKeterangan = document.querySelector('#keterangan-sesi');
const elNamaPutar = document.querySelector('#nama-putar');
const elKecepatan = document.querySelector('#kecepatan');
const elJarak = document.querySelector('#jarak');
const elWaktu = document.querySelector('#waktu');
const elWaktu60ft = document.querySelector('#waktu-60ft');
const elGrafik = document.querySelector('#grafik-kecepatan');
const elTitikGrafik = document.querySelector('#titik-grafik');
const elStatus = document.querySelector('#status');
const elStatusJudul = document.querySelector('#status-judul');
const elStatusKeterangan = document.querySelector('#status-keterangan');
const elSampelTerakhir = document.querySelector('#sampel-terakhir');
const elTitik = document.querySelector('#titik-kendaraan');
const elJejak = document.querySelector('#jejak');
const elProgres = document.querySelector('#progres-isi');
const elMenara = document.querySelector('#menara');
const elPilihanSesi = document.querySelector('#pilihan-sesi');
const tombolJeda = document.querySelector('#tombol-jeda');
const tombolUlangi = document.querySelector('#tombol-ulangi');
const tombolSinyal = document.querySelector('#tombol-sinyal');

// Keadaan pemutaran
let rekaman = null;              // isi file rekaman: { hz, mulai, sampel: [...] }
let nomorSampel = 0;             // urutan sampel berikutnya
let berjalan = true;             // false saat tombol Jeda ditekan
let sinyalPutus = false;         // true saat simulasi sinyal putus
let sampelTertahan = 0;          // sampel yang ditahan modul selama sinyal putus
let waktuDataTerakhir = Date.now(); // kapan sampel terakhir diterima (milidetik)
let statusSekarang = '';         // status yang sedang tampil
let titikJejak = [];             // titik yang sudah dilewati, untuk garis di peta
let titikGrafik = [];            // titik untuk garis grafik kecepatan
let waktuGaris = {};             // waktu yang sudah tercatat, misalnya { '60 ft': 2.54 }
let jarakSebelumnya = null;      // jarak di sampel sebelumnya (meter)
let waktuSebelumnya = null;      // waktu run di sampel sebelumnya (detik)


// ---------- 1 & 2. Memuat sesi dan rekamannya ----------

async function mulai() {
  const idSesi = new URLSearchParams(location.search).get('sesi') || SESI_BAWAAN;

  let semuaSesi;
  let sesi;
  try {
    semuaSesi = await ambilDaftarSesi();
    sesi = cariSesi(semuaSesi, idSesi) || cariSesi(semuaSesi, SESI_BAWAAN);
    rekaman = await ambilJson(sesi.rekaman);
  } catch (error) {
    elNamaPutar.textContent = 'Data belum bisa dimuat';
    elKeterangan.textContent = error.message;
    return;
  }

  elNamaPutar.textContent = 'Putar ulang ' + sesi.nama;
  elKeterangan.textContent = 'Memutar ulang rekaman asli ' + sesi.sumber + ' dari ' + sesi.nama +
    ' (' + sesi.jenis + ') dengan kecepatan nyata, sebagai contoh siaran langsung. ' +
    'Nanti datanya datang langsung dari modul TrackIQ lewat 4G.';
  tampilkanPilihanSesi(semuaSesi, sesi);

  ulangiDariStart();
  setInterval(langkah, 1000 / rekaman.hz); // 10 kali per detik
  setInterval(periksaStatusData, 250);     // 4 kali per detik
}

// Tombol untuk memutar sesi lain, misalnya live.html?sesi=10
function tampilkanPilihanSesi(semuaSesi, sesiAktif) {
  elPilihanSesi.innerHTML = semuaSesi.map((sesi) => {
    const tandaAktif = sesi.id === sesiAktif.id ? ' aria-current="page"' : '';
    return `<li><a class="tombol tombol-kecil tombol-garis-terang" href="live.html?sesi=${sesi.id}"${tandaAktif}>${sesi.nama}</a></li>`;
  }).join('');
}


// ---------- 3. Menerima sampel 10 kali per detik ----------

// Dipanggil oleh setInterval, seperti modul yang mengirim satu sampel tiap 100 ms
function langkah() {
  const rekamanHabis = nomorSampel >= rekaman.sampel.length;
  if (!berjalan || rekamanHabis) {
    return;
  }

  if (sinyalPutus) {
    sampelTertahan++; // sinyal putus: sampel ditahan di modul, tidak sampai ke web
    return;
  }

  // Sampel baru ditambah sampel yang tertahan selama sinyal putus (data susulan)
  const jumlah = 1 + sampelTertahan;
  sampelTertahan = 0;
  for (let i = 0; i < jumlah && nomorSampel < rekaman.sampel.length; i++) {
    terimaSampel(nomorSampel);
    nomorSampel++;
  }
}

// Menampilkan satu sampel: [kecepatan, jarak, x, y]
function terimaSampel(nomor) {
  const [kecepatan, jarak, x, y] = rekaman.sampel[nomor];

  // Waktu run dihitung dari nomor sampel. Sebelum start nilainya 0.
  const waktu = Math.max(0, (nomor - rekaman.mulai) / rekaman.hz);

  // Angka besar di kartu Live
  elKecepatan.textContent = formatAngka(kecepatan, 0);
  elJarak.textContent = formatAngka(jarak, 0);
  elWaktu.textContent = formatAngka(waktu, 1);

  // Grafik kecepatan: lebar 400 mewakili seluruh rekaman,
  // garis dasar di y = 130, dan 1 km/j = 1 satuan ke atas
  const xGrafik = nomor / (rekaman.sampel.length - 1) * 400;
  const yGrafik = 130 - kecepatan;
  titikGrafik.push(xGrafik + ',' + yGrafik);
  elGrafik.setAttribute('points', titikGrafik.join(' '));
  elTitikGrafik.setAttribute('cx', xGrafik);
  elTitikGrafik.setAttribute('cy', yGrafik);

  // Titik kendaraan dan jejaknya di peta
  elTitik.setAttribute('cx', x);
  elTitik.setAttribute('cy', y);
  titikJejak.push(x + ',' + y);
  elJejak.setAttribute('points', titikJejak.join(' '));

  // Garis kemajuan dari start ke 400 m (dalam persen)
  elProgres.style.width = Math.min(jarak / JARAK_FINIS, 1) * 100 + '%';

  catatGarisWaktu(jarak, waktu);
  waktuDataTerakhir = Date.now();
}

// Mencatat waktu saat kendaraan melewati 60 ft, 100 m, 200 m, dan 400 m
function catatGarisWaktu(jarak, waktu) {
  for (const garis of GARIS_WAKTU) {
    const sudahTercatat = garis.nama in waktuGaris;
    const baruDilewati = jarakSebelumnya !== null && jarak >= garis.jarak;
    if (!sudahTercatat && baruDilewati) {
      // Garis dilewati di antara sampel sebelumnya dan sampel ini.
      // Waktu tepatnya dihitung dengan perbandingan jarak (interpolasi linear).
      const bagian = (garis.jarak - jarakSebelumnya) / (jarak - jarakSebelumnya);
      waktuGaris[garis.nama] = waktuSebelumnya + bagian * (waktu - waktuSebelumnya);
      tampilkanMenaraWaktu();
    }
  }
  jarakSebelumnya = jarak;
  waktuSebelumnya = waktu;
}

// Menara waktu di panel kanan, dan angka 60 ft di kartu Live
function tampilkanMenaraWaktu() {
  elMenara.innerHTML = GARIS_WAKTU.map((garis) => {
    const waktu = waktuGaris[garis.nama];
    const teks = waktu === undefined ? '—' : formatAngka(waktu, 2) + ' s';
    return `<li><span>${garis.nama}</span><b>${teks}</b></li>`;
  }).join('');

  const waktu60ft = waktuGaris['60 ft'];
  elWaktu60ft.textContent = waktu60ft === undefined ? '–' : formatAngka(waktu60ft, 2);
}


// ---------- 4. Memeriksa status data 4 kali per detik ----------

function periksaStatusData() {
  const detikSejakData = (Date.now() - waktuDataTerakhir) / 1000;
  elSampelTerakhir.textContent = formatAngka(detikSejakData, 1);

  let status = 'stabil';
  if (nomorSampel >= rekaman.sampel.length) {
    status = 'selesai';
  } else if (!berjalan) {
    status = 'dijeda';
  } else if (detikSejakData > BATAS_TERTUNDA) {
    status = 'tertunda';
  }

  // Ubah tampilan hanya bila status berganti, agar pembaca layar
  // tidak membacakan teks yang sama berulang-ulang
  if (status !== statusSekarang) {
    statusSekarang = status;
    elStatus.className = 'status ' + status;
    elStatusJudul.textContent = TEKS_STATUS[status].judul;
    elStatusKeterangan.textContent = TEKS_STATUS[status].keterangan;
  }
}


// ---------- Tombol kontrol ----------

// Kembali ke awal rekaman
function ulangiDariStart() {
  nomorSampel = 0;
  sampelTertahan = 0;
  titikJejak = [];
  titikGrafik = [];
  waktuGaris = {};
  jarakSebelumnya = null;
  waktuSebelumnya = null;
  waktuDataTerakhir = Date.now();
  tampilkanMenaraWaktu();
}

tombolJeda.addEventListener('click', () => {
  berjalan = !berjalan;
  tombolJeda.textContent = berjalan ? 'Jeda' : 'Lanjutkan';
  waktuDataTerakhir = Date.now();
});

tombolUlangi.addEventListener('click', () => {
  ulangiDariStart();
  berjalan = true;
  tombolJeda.textContent = 'Jeda';
});

tombolSinyal.addEventListener('click', () => {
  sinyalPutus = !sinyalPutus;
  tombolSinyal.setAttribute('aria-pressed', sinyalPutus);
  tombolSinyal.textContent = sinyalPutus ? 'Pulihkan sinyal' : 'Simulasikan sinyal putus';
});

mulai();
