// daftar akun bawaan
const AKUN_BAWAAN = [
  { username: 'IndieStudio_ID', password: 'dev123', role: 'developer', label: 'Developer' },
  { username: 'Budi_Gamer', password: 'user123', role: 'user', label: 'User' },
  { username: 'admin', password: 'admin123', role: 'developer', label: 'Developer' }
];

function ambilDaftarAkun() {
  const akunTersimpan = JSON.parse(localStorage.getItem('indiearc_accounts')) || [];
  // Filter akun bawaan yang belum pernah diubah/disimpan di localStorage
  const bawaanBelumDiubah = AKUN_BAWAAN.filter(function (bawaan) {
    return !akunTersimpan.some(function (t) {
      return t.username.toLowerCase() === bawaan.username.toLowerCase();
    });
  });
  return akunTersimpan.concat(bawaanBelumDiubah);
}

function ambilSesi() {
  const defaultSesi = {
    username: 'Tamu',
    role: 'guest',
    mode: 'user',
    sudahLogin: false
  };
  return JSON.parse(localStorage.getItem('indiearc_sesi')) || defaultSesi;
}

function simpanSesi(sesiBaru) {
  localStorage.setItem('indiearc_sesi', JSON.stringify(sesiBaru));
}

// perbarui tampilan navbar dan halaman sesuai akun yang login
function perbaruiTampilanAkun() {
  const sesi = ambilSesi();
  const btnMode = document.getElementById('btnMode');
  const linkAuth = document.getElementById('linkAuth');
  const linkDevHub = document.getElementById('linkDevHub');
  const sapaanToko = document.getElementById('sapaanToko');

  if (btnMode) {
    btnMode.classList.remove('mode-tamu', 'mode-dev');

    if (!sesi.sudahLogin) {
      btnMode.textContent = 'Belum Login';
      btnMode.classList.add('mode-tamu');
      btnMode.title = 'Klik untuk login';
    } else if (sesi.role === 'developer' && sesi.mode === 'developer') {
      btnMode.textContent = 'Developer: ' + sesi.username;
      btnMode.classList.add('mode-dev');
      btnMode.title = 'Klik untuk lihat tampilan User';
    } else if (sesi.role === 'developer' && sesi.mode === 'user') {
      btnMode.textContent = 'User: ' + sesi.username;
      btnMode.title = 'Klik untuk kembali ke tampilan Developer';
    } else {
      btnMode.textContent = 'User: ' + sesi.username;
      btnMode.title = 'Akun User';
    }
  }

  if (linkAuth) {
    if (sesi.sudahLogin) {
      linkAuth.textContent = 'Logout';
      linkAuth.href = '#';
      linkAuth.onclick = function (e) {
        e.preventDefault();
        localStorage.removeItem('indiearc_sesi');
        alert('Berhasil logout.');
        window.location.href = 'index.html';
      };
    } else {
      linkAuth.textContent = 'Login';
      linkAuth.href = 'index.html';
    }
  }

  if (linkDevHub) {
    if (!sesi.sudahLogin || sesi.role !== 'developer' || sesi.mode !== 'developer') {
      linkDevHub.classList.add('terkunci');
      linkDevHub.title = 'Khusus akun Developer';
    } else {
      linkDevHub.classList.remove('terkunci');
      linkDevHub.title = 'Dashboard Developer';
    }
  }

  if (sapaanToko) {
    const info = sesi.sudahLogin
      ? 'Login sebagai ' + sesi.username
      : 'Belum login';
    sapaanToko.textContent = info + '. Pilih game atau demo di bawah.';
  }

  // atur akses halaman DevHub.html
  const pesanBukanDev = document.getElementById('pesanBukanDev');
  const kontenDevHub = document.getElementById('kontenDevHub');
  const judulAksesDev = document.getElementById('judulAksesDev');
  const deskripsiAksesDev = document.getElementById('deskripsiAksesDev');
  const namaStudioDev = document.getElementById('namaStudioDev');

  if (pesanBukanDev && kontenDevHub) {
    if (sesi.sudahLogin && sesi.role === 'developer' && sesi.mode === 'developer') {
      pesanBukanDev.style.display = 'none';
      kontenDevHub.style.display = 'block';
      if (namaStudioDev) namaStudioDev.textContent = sesi.username;
    } else {
      pesanBukanDev.style.display = 'block';
      kontenDevHub.style.display = 'none';

      if (!sesi.sudahLogin) {
        if (judulAksesDev) judulAksesDev.textContent = 'Halaman Khusus Developer';
        if (deskripsiAksesDev) {
          deskripsiAksesDev.textContent = 'Anda belum login. Silakan login menggunakan akun Developer untuk membuka halaman ini.';
        }
      } else if (sesi.role !== 'developer') {
        if (judulAksesDev) judulAksesDev.textContent = 'Akses Ditolak';
        if (deskripsiAksesDev) {
          deskripsiAksesDev.textContent = 'Akun "' + sesi.username + '" adalah akun User. Gunakan akun Developer untuk membuka Dev Hub.';
        }
      } else {
        if (judulAksesDev) judulAksesDev.textContent = 'Tampilan User Aktif';
        if (deskripsiAksesDev) {
          deskripsiAksesDev.textContent = 'Anda sedang memakai tampilan User. Klik tombol akun di kanan atas untuk kembali ke tampilan Developer.';
        }
      }
    }
  }
}

perbaruiTampilanAkun();

// tombol status akun di navbar
const btnMode = document.getElementById('btnMode');
if (btnMode) {
  btnMode.addEventListener('click', function () {
    const sesi = ambilSesi();

    if (!sesi.sudahLogin) {
      alert('Anda belum login. Silakan login terlebih dahulu.');
      window.location.href = 'index.html';
      return;
    }

    if (sesi.role !== 'developer') {
      alert('Akun "' + sesi.username + '" terdaftar sebagai User. Login dengan akun Developer untuk membuka mode Developer.');
      return;
    }

    if (sesi.mode === 'developer') {
      sesi.mode = 'user';
      simpanSesi(sesi);
      alert('Beralih ke tampilan User.');
    } else {
      sesi.mode = 'developer';
      simpanSesi(sesi);
      alert('Kembali ke tampilan Developer.');
    }
    perbaruiTampilanAkun();
  });
}

// menu hamburger di layar HP
const btnMenu = document.getElementById('btnMenu');
const menuNav = document.getElementById('menuNav');
if (btnMenu && menuNav) {
  btnMenu.addEventListener('click', function () {
    menuNav.classList.toggle('buka');
  });
}

// modal baca berita (Dashboard.html)
const btnBukaBerita = document.getElementById('btnBukaBerita');
const btnTutupBerita = document.getElementById('btnTutupBerita');
const modalBerita = document.getElementById('modalBerita');

if (btnBukaBerita && modalBerita) {
  btnBukaBerita.addEventListener('click', function () {
    modalBerita.showModal();
  });
}
if (btnTutupBerita && modalBerita) {
  btnTutupBerita.addEventListener('click', function () {
    modalBerita.close();
  });
}

// tombol suka berita (Dashboard.html)
const btnLikeBerita = document.getElementById('btnLikeBerita');
const jumlahLike = document.getElementById('jumlahLike');
let sudahLike = false;
if (btnLikeBerita && jumlahLike) {
  btnLikeBerita.addEventListener('click', function () {
    let angka = parseInt(jumlahLike.textContent, 10);
    if (!sudahLike) {
      jumlahLike.textContent = angka + 1;
      btnLikeBerita.classList.add('tombol-utama');
      sudahLike = true;
    } else {
      jumlahLike.textContent = angka - 1;
      btnLikeBerita.classList.remove('tombol-utama');
      sudahLike = false;
    }
  });
}

// kirim komentar berita (Dashboard.html)
const formKomentar = document.getElementById('formKomentar');
const inputKomentar = document.getElementById('inputKomentar');
const daftarKomentar = document.getElementById('daftarKomentar');
if (formKomentar && inputKomentar && daftarKomentar) {
  formKomentar.addEventListener('submit', function (e) {
    e.preventDefault();
    const isi = inputKomentar.value.trim();
    if (!isi) return;

    const sesi = ambilSesi();
    const namaPengirim = sesi.sudahLogin ? sesi.username : 'Tamu';
    const itemBaru = document.createElement('article');
    itemBaru.className = 'item-komentar';
    itemBaru.innerHTML = '<strong>' + namaPengirim + ':</strong> ' + isi;
    daftarKomentar.prepend(itemBaru);
    inputKomentar.value = '';
    alert('Komentar terkirim!');
  });
}

// filter kategori, tag genre, dan pencarian (TokoGame.html & PasarAset.html)
const tombolFilter = document.querySelectorAll('.tombol-filter');
const tombolGenre = document.querySelectorAll('.tombol-genre');
const tagGenreKartu = document.querySelectorAll('.tag-genre[data-genre]');
const itemFilter = document.querySelectorAll('.item-filter');
const cariGame = document.getElementById('cariGame');
const pesanKosongToko = document.getElementById('pesanKosongToko');

let kategoriAktif = 'semua';
let genreAktif = 'semua';

function terapkanFilterKatalog() {
  const kataKunci = cariGame ? cariGame.value.trim().toLowerCase() : '';
  let jumlahTampil = 0;

  itemFilter.forEach(function (item) {
    const kategoriItem = item.getAttribute('data-kategori') || '';
    const genreItem = (item.getAttribute('data-genre') || '').toLowerCase().split(/\s+/).filter(Boolean);
    const judul = (item.getAttribute('data-judul') || '').toLowerCase();

    const cocokKategori = kategoriAktif === 'semua' || kategoriItem === kategoriAktif;
    const cocokGenre = genreAktif === 'semua' || genreItem.includes(genreAktif);
    const cocokCari = !kataKunci || judul.includes(kataKunci) || genreItem.some(function (g) {
      return g.includes(kataKunci);
    });

    if (cocokKategori && cocokGenre && cocokCari) {
      item.style.display = 'flex';
      jumlahTampil++;
    } else {
      item.style.display = 'none';
    }
  });

  if (pesanKosongToko) {
    pesanKosongToko.style.display = jumlahTampil === 0 ? 'block' : 'none';
  }
}

tombolFilter.forEach(function (btn) {
  btn.addEventListener('click', function () {
    tombolFilter.forEach(function (b) {
      b.classList.remove('aktif');
    });
    btn.classList.add('aktif');
    kategoriAktif = btn.getAttribute('data-kategori') || 'semua';
    terapkanFilterKatalog();
  });
});

function pilihGenre(genreDipilih) {
  genreAktif = genreDipilih || 'semua';
  tombolGenre.forEach(function (btn) {
    if (btn.getAttribute('data-genre') === genreAktif) {
      btn.classList.add('aktif');
    } else {
      btn.classList.remove('aktif');
    }
  });
  terapkanFilterKatalog();
}

tombolGenre.forEach(function (btn) {
  btn.addEventListener('click', function () {
    pilihGenre(btn.getAttribute('data-genre'));
  });
});

// klik tag genre di dalam kartu game langsung memfilter berdasarkan genre tersebut
tagGenreKartu.forEach(function (tag) {
  tag.addEventListener('click', function () {
    const genreTag = tag.getAttribute('data-genre');
    pilihGenre(genreAktif === genreTag ? 'semua' : genreTag);
  });
});

if (cariGame) {
  cariGame.addEventListener('input', terapkanFilterKatalog);
}

// wishlist game (TokoGame.html)
function toggleWishlist(tombol, namaGame) {
  tombol.classList.toggle('disukai');
  if (tombol.classList.contains('disukai')) {
    tombol.innerHTML = '&#9829;';
    alert('"' + namaGame + '" ditambahkan ke Wishlist.');
  } else {
    tombol.innerHTML = '&#9825;';
    alert('"' + namaGame + '" dihapus dari Wishlist.');
  }
}

// simpan transaksi ke localStorage
function simpanTransaksi(nama, kategori, harga) {
  const daftarLama = JSON.parse(localStorage.getItem('indiearc_history')) || [];
  const nomorAcak = Math.floor(1030 + Math.random() * 8900);
  const tanggalHariIni = new Date().toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

  daftarLama.unshift({
    id: '#ARC-' + nomorAcak,
    nama: nama,
    kategori: kategori,
    tanggal: tanggalHariIni,
    harga: harga
  });

  localStorage.setItem('indiearc_history', JSON.stringify(daftarLama));
}

// beli dan unduh item (TokoGame.html & PasarAset.html)
function beliItem(nama, kategori, harga) {
  const sesi = ambilSesi();
  if (!sesi.sudahLogin) {
    alert('Silakan login terlebih dahulu sebelum membeli.');
    window.location.href = 'index.html';
    return;
  }
  const konfirmasi = confirm('Akun: ' + sesi.username + '\nBeli "' + nama + '" seharga ' + harga + '?');
  if (konfirmasi) {
    simpanTransaksi(nama, kategori, harga);
    alert('Pembelian berhasil! Cek di halaman History.');
  }
}

function unduhItem(nama, kategori) {
  simpanTransaksi(nama, kategori, 'Gratis');
  alert('Mengunduh "' + nama + '"...');
}

// info lisensi aset (PasarAset.html)
function infoLisensi(jenis, keterangan) {
  alert('Lisensi: ' + jenis + '\n\n' + keterangan);
}

// daftar event dan pengingat rilis (Event.html)
function daftarEvent(tombol, namaEvent) {
  const sesi = ambilSesi();
  if (!sesi.sudahLogin) {
    alert('Silakan login terlebih dahulu untuk mendaftar event.');
    window.location.href = 'index.html';
    return;
  }
  alert('Berhasil mendaftar "' + namaEvent + '" atas nama ' + sesi.username + '.');
  tombol.textContent = 'Terdaftar';
  tombol.disabled = true;
}

function aktifkanPengingat(tombol, namaGame) {
  alert('Pengingat rilis "' + namaGame + '" diaktifkan.');
  tombol.textContent = 'Diingatkan';
}

// tambah game baru di DevHub.html
const formPublishGame = document.getElementById('formPublishGame');
const tabelGameDev = document.getElementById('tabelGameDev');
if (formPublishGame && tabelGameDev) {
  formPublishGame.addEventListener('submit', function (e) {
    e.preventDefault();
    const judul = document.getElementById('judulGameBaru').value.trim();
    const genreEl = document.getElementById('genreGameBaru');
    const genre = genreEl ? genreEl.value : 'Indie';
    const jenis = document.getElementById('jenisRilisBaru').value;
    const harga = document.getElementById('hargaGameBaru').value.trim();

    const baris = document.createElement('tr');
    baris.innerHTML =
      '<td><strong>' + judul + '</strong> (' + jenis + ') <span class="tag-genre tag-genre-statis">#' + genre + '</span></td>' +
      '<td><button class="badge-aktif tombol-status" onclick="ubahStatusGame(this)">Tayang</button></td>' +
      '<td>' + harga + '</td>' +
      '<td>1 orang</td>' +
      '<td>0 pembeli</td>' +
      '<td>Rp 0</td>';

    tabelGameDev.prepend(baris);
    formPublishGame.reset();
    alert('Game "' + judul + '" berhasil ditambahkan.');
  });
}

function ubahStatusGame(tombol) {
  if (tombol.textContent === 'Tayang') {
    tombol.textContent = 'Draft';
    tombol.classList.add('badge-draft');
  } else {
    tombol.textContent = 'Tayang';
    tombol.classList.remove('badge-draft');
  }
}

const btnTarikSaldo = document.getElementById('btnTarikSaldo');
const saldoDev = document.getElementById('saldoDev');
if (btnTarikSaldo && saldoDev) {
  btnTarikSaldo.addEventListener('click', function () {
    if (saldoDev.textContent === 'Rp 0') {
      alert('Saldo sudah ditarik.');
      return;
    }
    const yakin = confirm('Tarik saldo sebesar ' + saldoDev.textContent + '?');
    if (yakin) {
      saldoDev.textContent = 'Rp 0';
      alert('Penarikan saldo berhasil diproses.');
    }
  });
}

// tampilkan history transaksi (HistoryPembelianUser.html)
const tabelHistory = document.getElementById('tabelHistory');
if (tabelHistory) {
  const dataTersimpan = JSON.parse(localStorage.getItem('indiearc_history')) || [];
  dataTersimpan.forEach(function (item) {
    const baris = document.createElement('tr');
    baris.innerHTML =
      '<td>' + item.id + '</td>' +
      '<td><strong>' + item.nama + '</strong></td>' +
      '<td>' + item.kategori + '</td>' +
      '<td>' + item.tanggal + '</td>' +
      '<td>' + item.harga + '</td>' +
      '<td><button class="tombol tombol-sekunder" onclick="alert(\'Mengunduh ' + item.nama + '...\')">Unduh</button></td>';
    tabelHistory.prepend(baris);
  });
}

// login (index.html) - role terdeteksi otomatis berdasarkan akun yang masuk
const formLogin = document.getElementById('formLogin');
if (formLogin) {
  formLogin.addEventListener('submit', function (e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;

    const daftarAkun = ambilDaftarAkun();
    const akunCocok = daftarAkun.find(function (a) {
      return a.username.toLowerCase() === username.toLowerCase();
    });

    if (!akunCocok) {
      alert('Username tidak ditemukan.');
      return;
    }

    if (akunCocok.password !== password) {
      alert('Kata sandi salah.');
      return;
    }

    simpanSesi({
      username: akunCocok.username,
      role: akunCocok.role,
      mode: akunCocok.role,
      sudahLogin: true
    });

    alert('Berhasil masuk sebagai ' + akunCocok.username + ' (' + akunCocok.label + ').');
    window.location.href = akunCocok.role === 'developer' ? 'DevHub.html' : 'Dashboard.html';
  });
}


// lupa kata sandi (index.html) - simulasi lokal menggunakan localStorage tanpa database
const btnLupaSandi = document.getElementById('btnLupaSandi');
const btnTutupLupaSandi = document.getElementById('btnTutupLupaSandi');
const modalLupaSandi = document.getElementById('modalLupaSandi');
const formLupaSandi = document.getElementById('formLupaSandi');

if (btnLupaSandi && modalLupaSandi) {
  btnLupaSandi.addEventListener('click', function () {
    const inputLoginUser = document.getElementById('loginUsername');
    const inputResetUser = document.getElementById('resetUsername');
    if (inputLoginUser && inputResetUser && inputLoginUser.value.trim()) {
      inputResetUser.value = inputLoginUser.value.trim();
    }
    modalLupaSandi.showModal();
  });
}

if (btnTutupLupaSandi && modalLupaSandi) {
  btnTutupLupaSandi.addEventListener('click', function () {
    modalLupaSandi.close();
  });
}

if (formLupaSandi) {
  formLupaSandi.addEventListener('submit', function (e) {
    e.preventDefault();
    const username = document.getElementById('resetUsername').value.trim();
    const sandiBaru = document.getElementById('resetPasswordBaru').value;
    const konfirmasi = document.getElementById('resetKonfirmasi').value;

    if (sandiBaru.length < 6) {
      alert('Kata sandi baru minimal 6 karakter.');
      return;
    }

    if (sandiBaru !== konfirmasi) {
      alert('Konfirmasi kata sandi baru tidak cocok.');
      return;
    }

    const daftarAkun = ambilDaftarAkun();
    const akunCocok = daftarAkun.find(function (a) {
      return a.username.toLowerCase() === username.toLowerCase();
    });

    if (!akunCocok) {
      alert('Username "' + username + '" tidak ditemukan. Pastikan akun sudah terdaftar.');
      return;
    }

    // simpan kata sandi baru di localStorage (berlaku untuk akun bawaan maupun akun hasil register)
    const sandiBaruMap = JSON.parse(localStorage.getItem('indiearc_password_overrides')) || {};
    sandiBaruMap[akunCocok.username.toLowerCase()] = sandiBaru;
    localStorage.setItem('indiearc_password_overrides', JSON.stringify(sandiBaruMap));

    alert('Kata sandi untuk "' + akunCocok.username + '" berhasil diperbarui! Silakan login dengan kata sandi baru.');
    formLupaSandi.reset();
    if (modalLupaSandi) modalLupaSandi.close();

    const inputLoginUser = document.getElementById('loginUsername');
    if (inputLoginUser) inputLoginUser.value = akunCocok.username;
  });
}

// register (Register.html)
const formRegister = document.getElementById('formRegister');
if (formRegister) {
  formRegister.addEventListener('submit', function (e) {
    e.preventDefault();
    const username = document.getElementById('regUsername').value.trim();
    const pass = document.getElementById('regPassword').value;
    const konfirmasi = document.getElementById('regKonfirmasi').value;
    const roleDipilih = document.querySelector('input[name="roleRegister"]:checked').value;

    if (pass !== konfirmasi) {
      alert('Konfirmasi kata sandi tidak sama.');
      return;
    }

    const daftarAkun = ambilDaftarAkun();
    const sudahAda = daftarAkun.some(function (a) {
      return a.username.toLowerCase() === username.toLowerCase();
    });

    if (sudahAda) {
      alert('Username sudah digunakan.');
      return;
    }

    const akunTersimpan = JSON.parse(localStorage.getItem('indiearc_accounts')) || [];
    akunTersimpan.push({
      username: username,
      password: pass,
      role: roleDipilih,
      label: roleDipilih === 'developer' ? 'Developer' : 'User'
    });
    localStorage.setItem('indiearc_accounts', JSON.stringify(akunTersimpan));

    simpanSesi({
      username: username,
      role: roleDipilih,
      mode: roleDipilih,
      sudahLogin: true
    });

    alert('Pendaftaran berhasil! Selamat datang, ' + username + '.');
    window.location.href = roleDipilih === 'developer' ? 'DevHub.html' : 'Dashboard.html';
  });
}

// lupa kata sandi (index.html)
const linkLupaSandi = document.getElementById('linkLupaSandi');
const modalLupaSandi = document.getElementById('modalLupaSandi');
const btnTutupLupaSandi = document.getElementById('btnTutupLupaSandi');
const formLupaSandi = document.getElementById('formLupaSandi');

if (linkLupaSandi && modalLupaSandi) {
  linkLupaSandi.addEventListener('click', function (e) {
    e.preventDefault();
    modalLupaSandi.showModal();
  });
}

if (btnTutupLupaSandi && modalLupaSandi) {
  btnTutupLupaSandi.addEventListener('click', function () {
    modalLupaSandi.close();
  });
}

if (formLupaSandi && modalLupaSandi) {
  formLupaSandi.addEventListener('submit', function (e) {
    e.preventDefault();
    const username = document.getElementById('resetUsername').value.trim();
    const sandiBaru = document.getElementById('resetPasswordBaru').value;

    // Cari akun di gabungan akun bawaan + akun localStorage
    const akun = ambilDaftarAkun().find(function (a) {
      return a.username.toLowerCase() === username.toLowerCase();
    });

    if (!akun) {
      alert('Username tidak ditemukan.');
      return;
    }

    // Simpan atau perbarui data akun di localStorage
    const akunTersimpan = JSON.parse(localStorage.getItem('indiearc_accounts')) || [];
    const idx = akunTersimpan.findIndex(function (a) {
      return a.username.toLowerCase() === akun.username.toLowerCase();
    });

    const dataBaru = {
      username: akun.username,
      password: sandiBaru,
      role: akun.role,
      label: akun.label
    };

    if (idx !== -1) {
      akunTersimpan[idx] = dataBaru;
    } else {
      akunTersimpan.push(dataBaru);
    }

    localStorage.setItem('indiearc_accounts', JSON.stringify(akunTersimpan));
    alert('Kata sandi untuk ' + akun.username + ' berhasil diubah!');
    formLupaSandi.reset();
    modalLupaSandi.close();
  });

}
// Konfigurasi file .txt lisensi (mudah ditambah atau diganti)
const FILE_LISENSI = {
  komersial: {
    judul: 'Lisensi Komersial',
    file: 'lisensi/lisensi-standar.txt'
  },
  cc0: {
    judul: 'Lisensi CC0 (Gratis)',
    file: 'lisensi/lisensi-standar.txt'
  },
  test: {
    judul: 'Ini test',
    file: 'lisensi/lisensi-test.txt'
  }
  // Tambah lisensi baru cukup tambah key di sini:
  // kustom: { judul: 'Lisensi Kustom', file: 'lisensi/lisensi-kustom.txt' }
};

const modalLisensi = document.getElementById('modalLisensi');
const btnTutupLisensi = document.getElementById('btnTutupLisensi');

async function bukaLisensi(kodeLisensi) {
  if (!modalLisensi) return;

  const info = FILE_LISENSI[kodeLisensi] || FILE_LISENSI.komersial;
  const kotakTeks = document.getElementById('isiTeksLisensi');

  document.getElementById('judulModalLisensi').textContent = info.judul;
  kotakTeks.textContent = 'Memuat teks lisensi...';

  modalLisensi.showModal();

  try {
    const respon = await fetch(info.file);
    if (!respon.ok) throw new Error('Gagal memuat');
    kotakTeks.textContent = await respon.text();
  } catch (err) {
    kotakTeks.textContent = 'Teks lisensi belum dapat dimuat. Jalankan lewat web server lokal dan pastikan file lisensi tersedia.';
  }
}

if (btnTutupLisensi && modalLisensi) {
  btnTutupLisensi.addEventListener('click', function () {
    modalLisensi.close();
  });
}