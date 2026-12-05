// ================================================================
// kontak.js: formulir di halaman Kontak
// 1. Memeriksa setiap isian dan menampilkan pesan error di bawahnya.
// 2. Bila semua benar, menyusun pesan lalu membukanya di WhatsApp
//    atau aplikasi email. Website tidak menyimpan data apa pun.
// ================================================================

const NOMOR_WHATSAPP = '628813373340'; // 0881-3373-340 ditulis dengan kode negara 62
const EMAIL_TIM = 'trackiq.stp@gmail.com';

const formulir = document.querySelector('#formulir-kontak');
const statusKirim = document.querySelector('#status-kirim');

// Aturan setiap isian. Kuncinya sama dengan atribut name di HTML.
// Fungsi menerima isi isian dan mengembalikan pesan error,
// atau teks kosong ('') bila isian sudah benar.
const ATURAN = {
  nama: (isi) => {
    if (isi === '') {
      return 'Nama wajib diisi.';
    }
    if (isi.length < 2) {
      return 'Nama minimal 2 huruf.';
    }
    return '';
  },
  email: (isi) => {
    if (isi === '') {
      return 'Email wajib diisi agar tim bisa membalas.';
    }
    // Pola sederhana: teks, tanda @, teks, titik, teks (tanpa spasi)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(isi)) {
      return 'Format email belum benar, contoh: nama@email.com';
    }
    return '';
  },
  keperluan: (isi) => {
    if (isi === '') {
      return 'Pilih salah satu keperluan.';
    }
    return '';
  },
  pesan: (isi) => {
    if (isi === '') {
      return 'Pesan wajib diisi.';
    }
    if (isi.length < 10) {
      return 'Pesan minimal 10 karakter.';
    }
    return '';
  },
};

// Memeriksa satu isian: menulis pesan error di bawahnya dan menandai
// isian yang salah dengan aria-invalid (tepinya jadi merah lewat CSS,
// dan pembaca layar tahu isian itu salah).
// Hasilnya true bila isian sudah benar.
function periksaIsian(isian) {
  const pesanError = ATURAN[isian.name](isian.value.trim());
  document.querySelector('#error-' + isian.name).textContent = pesanError;
  isian.setAttribute('aria-invalid', pesanError !== '');
  return pesanError === '';
}

// Menyusun isi pesan dari data formulir. \n artinya pindah baris.
function susunPesan(data) {
  return 'Halo TrackIQ ITS, saya ' + data.nama + '.\n' +
    'Keperluan: ' + data.keperluan + '\n\n' +
    data.pesan + '\n\n' +
    'Email untuk balasan: ' + data.email;
}

formulir.addEventListener('submit', (event) => {
  event.preventDefault(); // formulir tidak dikirim ke server mana pun
  statusKirim.innerHTML = '';

  // 1. Periksa semua isian. Fokus pindah ke isian salah yang pertama.
  let isianSalahPertama = null;
  for (const nama in ATURAN) {
    const isian = formulir.elements[nama];
    const benar = periksaIsian(isian);
    if (!benar && isianSalahPertama === null) {
      isianSalahPertama = isian;
    }
  }
  if (isianSalahPertama !== null) {
    isianSalahPertama.focus();
    return;
  }

  // 2. Semua benar: susun pesan
  const data = {
    nama: formulir.elements.nama.value.trim(),
    email: formulir.elements.email.value.trim(),
    keperluan: formulir.elements.keperluan.value,
    pesan: formulir.elements.pesan.value.trim(),
  };
  const isiPesan = susunPesan(data);

  // 3. Buka aplikasi sesuai tombol yang ditekan.
  //    event.submitter adalah tombol kirim yang ditekan.
  //    encodeURIComponent mengubah spasi, baris baru, dan tanda baca
  //    agar aman dimasukkan ke alamat (URL).
  if (event.submitter.value === 'whatsapp') {
    window.open('https://wa.me/' + NOMOR_WHATSAPP + '?text=' + encodeURIComponent(isiPesan), '_blank');
    statusKirim.innerHTML = '<p class="pesan-berhasil">Pesan sudah disusun dan dibuka di WhatsApp. Tinggal tekan kirim di sana.</p>';
  } else {
    const subjek = 'Pesan dari website: ' + data.keperluan;
    location.href = 'mailto:' + EMAIL_TIM + '?subject=' + encodeURIComponent(subjek) + '&body=' + encodeURIComponent(isiPesan);
    statusKirim.innerHTML = '<p class="pesan-berhasil">Pesan sudah disusun di aplikasi email. Bila aplikasi tidak terbuka, kirim langsung ke ' + EMAIL_TIM + '.</p>';
  }
});

// Isian yang sudah ditandai salah diperiksa lagi setiap kali diubah,
// agar pesan error hilang begitu isinya benar
formulir.addEventListener('input', (event) => {
  const isian = event.target;
  if (isian.getAttribute('aria-invalid') === 'true') {
    periksaIsian(isian);
  }
});
