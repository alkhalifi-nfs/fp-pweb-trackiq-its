// ================================================================
// masuk.js: formulir Masuk tim
// Polanya sama dengan kontak.js: periksa setiap isian dulu, tampilkan
// pesan error di bawahnya, baru formulir boleh dikirim.
//
// Login asli diproses server TrackIQ di trackiqits.com. Di tautan
// percobaan (GitHub Pages atau komputer sendiri) tidak ada server,
// jadi formulir tidak dikirim dan muncul keterangan saja.
// ================================================================

const formulirMasuk = document.querySelector('#formulir-masuk');
const statusMasuk = document.querySelector('#status-masuk');

// Aturan setiap isian. Kuncinya sama dengan atribut name di HTML.
const ATURAN = {
  email: (isi) => {
    if (isi === '') {
      return 'Email wajib diisi.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(isi)) {
      return 'Format email belum benar, contoh: nama@email.com';
    }
    return '';
  },
  password: (isi) => {
    if (isi === '') {
      return 'Kata sandi wajib diisi.';
    }
    return '';
  },
};

// Sama dengan kontak.js: tulis pesan error dan tandai isian yang salah
function periksaIsian(isian) {
  const pesanError = ATURAN[isian.name](isian.value.trim());
  document.querySelector('#error-' + isian.name).textContent = pesanError;
  isian.setAttribute('aria-invalid', pesanError !== '');
  return pesanError === '';
}

formulirMasuk.addEventListener('submit', (event) => {
  statusMasuk.innerHTML = '';

  // 1. Periksa semua isian. Bila ada yang salah, formulir tidak dikirim.
  let isianSalahPertama = null;
  for (const nama in ATURAN) {
    const isian = formulirMasuk.elements[nama];
    const benar = periksaIsian(isian);
    if (!benar && isianSalahPertama === null) {
      isianSalahPertama = isian;
    }
  }
  if (isianSalahPertama !== null) {
    event.preventDefault();
    isianSalahPertama.focus();
    return;
  }

  // 2. Isian benar. Formulir hanya benar-benar dikirim di trackiqits.com.
  if (!location.hostname.endsWith('trackiqits.com')) {
    event.preventDefault();
    statusMasuk.innerHTML = '<p class="pesan pesan-info">Ini versi percobaan redesain, jadi belum ada server untuk login. Email dan kata sandi tidak dikirim ke mana pun. Untuk masuk sungguhan, buka <a href="https://trackiqits.com/login/">trackiqits.com</a>.</p>';
  }
});

// Isian yang sudah ditandai salah diperiksa lagi setiap kali diubah
formulirMasuk.addEventListener('input', (event) => {
  const isian = event.target;
  if (isian.getAttribute('aria-invalid') === 'true') {
    periksaIsian(isian);
  }
});
