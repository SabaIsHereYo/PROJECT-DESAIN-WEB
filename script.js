// daftar akun bawaan
const AKUN_BAWAAN = [
  { username: 'IndieStudio_ID', password: 'dev123', role: 'developer', label: 'Developer' },
  { username: 'Budi_Gamer', password: 'user123', role: 'user', label: 'User' },
  { username: 'admin', password: 'admin123', role: 'developer', label: 'Developer' }
];

// helper aman mencegah injeksi HTML saat merender teks pengguna
function escapeHtml(teks) {
  return String(teks)
    .split('&').join('&amp;')
    .split('<').join('&lt;')
    .split('>').join('&gt;')
    .split('"').join('&quot;')
    .split("'").join('&#39;');
}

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

// true hanya jika akun Developer sedang memakai Mode Developer
function apakahDeveloperAktif(sesi) {
  return Boolean(sesi && sesi.sudahLogin && sesi.role === 'developer' && sesi.mode === 'developer');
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
      muatDataDevHub(sesi.username);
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

  // sinkronkan halaman Event dan Pasar Aset sesuai akun & mode yang aktif
  perbaruiTampilanEvent(sesi);
  perbaruiTampilanPasarAset(sesi);
}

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

// filter kategori, tag genre, dan pencarian (TokoGame.html, PasarAset.html, Event.html)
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
    const genreItem = (item.getAttribute('data-genre') || '').toLowerCase().split(' ').filter(Boolean);
    const judul = (item.getAttribute('data-judul') || '').toLowerCase();

    const cocokKategori = kategoriAktif === 'semua' || kategoriItem === kategoriAktif;
    const cocokGenre = genreAktif === 'semua' || genreItem.includes(genreAktif);
    const cocokCari = !kataKunci || judul.includes(kataKunci) || genreItem.some(function (g) {
      return g.includes(kataKunci);
    });

    if (cocokKategori && cocokGenre && cocokCari) {
      item.style.display = item.classList.contains('baris-jadwal') ? 'grid' : 'flex';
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

// ============================================================
// EVENT & GAME JAM - EVENT KHUSUS DEVELOPER VS EVENT TERBUKA UNTUK USER
// ============================================================
function ambilEventTerdaftar(username) {
  const semua = JSON.parse(localStorage.getItem('indiearc_event_registrations')) || {};
  return semua[username.toLowerCase()] || [];
}

function simpanEventTerdaftar(username, namaEvent, aksesEvent) {
  const semua = JSON.parse(localStorage.getItem('indiearc_event_registrations')) || {};
  const kunci = username.toLowerCase();
  const daftar = semua[kunci] || [];

  const sudahAda = daftar.some(function (ev) {
    return ev.nama === namaEvent;
  });

  if (!sudahAda) {
    const tanggal = new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
    daftar.unshift({
      nama: namaEvent,
      akses: aksesEvent,
      tanggal: tanggal
    });
    semua[kunci] = daftar;
    localStorage.setItem('indiearc_event_registrations', JSON.stringify(semua));
  }
}

function ambilPengingatUser(username) {
  const semua = JSON.parse(localStorage.getItem('indiearc_pengingat')) || {};
  return semua[username.toLowerCase()] || [];
}

function perbaruiTampilanEvent(sesi) {
  const infoAksesEvent = document.getElementById('infoAksesEvent');
  const tombolEventDev = document.querySelectorAll('[data-akses-event="developer"]');
  const tombolEventUmum = document.querySelectorAll('[data-akses-event="umum"]');
  const tombolPengingat = document.querySelectorAll('[data-pengingat]');

  if (!infoAksesEvent && !tombolEventDev.length) return;

  const isDevAktif = apakahDeveloperAktif(sesi);
  const terdaftar = sesi.sudahLogin ? ambilEventTerdaftar(sesi.username) : [];
  const pengingat = sesi.sudahLogin ? ambilPengingatUser(sesi.username) : [];

  if (infoAksesEvent) {
    infoAksesEvent.classList.remove('akses-dev', 'akses-user');
    if (!sesi.sudahLogin) {
      infoAksesEvent.innerHTML = '<span><strong>Belum Login:</strong> Silakan login terlebih dahulu. Event berlabel <strong>Khusus Developer</strong> hanya bisa didaftarkan oleh akun Developer.</span>';
    } else if (isDevAktif) {
      infoAksesEvent.classList.add('akses-dev');
      infoAksesEvent.innerHTML = '<span><strong>Akses Developer Aktif (' + escapeHtml(sesi.username) + '):</strong> Anda dapat mendaftar seluruh <strong>Event Khusus Developer</strong> (Game Jam &amp; Workshop) serta Event Komunitas.</span>';
    } else if (sesi.role === 'developer' && sesi.mode === 'user') {
      infoAksesEvent.classList.add('akses-user');
      infoAksesEvent.innerHTML = '<span><strong>Mode User Aktif (' + escapeHtml(sesi.username) + '):</strong> Event Khusus Developer sedang terkunci. Klik badge akun di kanan atas untuk kembali ke <strong>Mode Developer</strong>.</span>';
    } else {
      infoAksesEvent.classList.add('akses-user');
      infoAksesEvent.innerHTML = '<span><strong>Akun User Biasa (' + escapeHtml(sesi.username) + '):</strong> Anda dapat mengikuti <strong>Event Terbuka / Playtest</strong> &amp; Pengingat Rilis. Event berlabel <strong>Khusus Developer</strong> tidak dapat didaftarkan oleh akun User.</span>';
    }
  }

  tombolEventDev.forEach(function (btn) {
    if (!btn.dataset.labelAsli) {
      btn.dataset.labelAsli = btn.textContent.trim();
    }
    const namaEvent = btn.getAttribute('data-event');
    const sudahDaftar = terdaftar.some(function (ev) { return ev.nama === namaEvent; });

    btn.classList.remove('tombol-terkunci');
    btn.disabled = false;

    if (sudahDaftar && isDevAktif) {
      btn.textContent = 'Terdaftar (Dev)';
      btn.disabled = true;
    } else if (!isDevAktif && sesi.sudahLogin) {
      btn.textContent = 'Khusus Developer';
      btn.classList.add('tombol-terkunci');
      btn.title = 'Hanya akun Developer aktif yang dapat mendaftar event ini';
    } else {
      btn.textContent = btn.dataset.labelAsli;
      btn.title = 'Daftar event khusus Developer';
    }
  });

  tombolEventUmum.forEach(function (btn) {
    if (!btn.dataset.labelAsli) {
      btn.dataset.labelAsli = btn.textContent.trim();
    }
    const namaEvent = btn.getAttribute('data-event');
    const sudahDaftar = terdaftar.some(function (ev) { return ev.nama === namaEvent; });

    if (sudahDaftar) {
      btn.textContent = 'Terdaftar';
      btn.disabled = true;
    } else {
      btn.textContent = btn.dataset.labelAsli;
      btn.disabled = false;
    }
  });

  tombolPengingat.forEach(function (btn) {
    const namaGame = btn.getAttribute('data-pengingat');
    if (pengingat.includes(namaGame)) {
      btn.textContent = 'Diingatkan';
      btn.disabled = true;
    } else {
      btn.textContent = 'Ingatkan Saya';
      btn.disabled = false;
    }
  });
}

function daftarEvent(tombol, namaEvent, aksesEvent) {
  const sesi = ambilSesi();
  const tipeAkses = aksesEvent || 'umum';

  if (!sesi.sudahLogin) {
    alert('Silakan login terlebih dahulu untuk mendaftar event "' + namaEvent + '".');
    window.location.href = 'index.html';
    return;
  }

  // PEMBATASAN TEGAS: User biasa TIDAK BOLEH mendaftar event khusus Developer
  if (tipeAkses === 'developer') {
    if (sesi.role !== 'developer') {
      alert(
        'Akses Ditolak!\n\n' +
        'Event "' + namaEvent + '" dibuat khusus untuk akun Developer.\n' +
        'Akun "' + sesi.username + '" terdaftar sebagai User biasa, sehingga hanya dapat mengikuti Event Terbuka / Komunitas dan Pengingat Rilis.'
      );
      return;
    }

    if (sesi.mode !== 'developer') {
      const beralih = confirm(
        'Anda sedang dalam Mode User.\n' +
        'Event "' + namaEvent + '" memerlukan Mode Developer aktif.\n\n' +
        'Beralih ke Mode Developer sekarang untuk mendaftar?'
      );
      if (!beralih) return;
      sesi.mode = 'developer';
      simpanSesi(sesi);
    }
  }

  simpanEventTerdaftar(sesi.username, namaEvent, tipeAkses);
  alert(
    'Berhasil mendaftar "' + namaEvent + '" atas nama ' + sesi.username +
    (tipeAkses === 'developer' ? ' (Peserta Developer).' : ' (Peserta Komunitas).')
  );
  perbaruiTampilanAkun();
}

function aktifkanPengingat(tombol, namaGame) {
  const sesi = ambilSesi();
  if (!sesi.sudahLogin) {
    alert('Silakan login terlebih dahulu untuk mengaktifkan pengingat rilis.');
    window.location.href = 'index.html';
    return;
  }

  const semua = JSON.parse(localStorage.getItem('indiearc_pengingat')) || {};
  const kunci = sesi.username.toLowerCase();
  const daftar = semua[kunci] || [];
  if (!daftar.includes(namaGame)) {
    daftar.push(namaGame);
    semua[kunci] = daftar;
    localStorage.setItem('indiearc_pengingat', JSON.stringify(semua));
  }

  alert('Pengingat rilis "' + namaGame + '" diaktifkan untuk akun ' + sesi.username + '.');
  perbaruiTampilanAkun();
}

// info hak akses Pasar Aset (PasarAset.html)
// User & Developer sama-sama bisa melihat katalog, membaca Lisensi, dan mengunduh aset.
// Upload aset produksi game khusus Developer (fitur upload belum dibuat).
function perbaruiTampilanPasarAset(sesi) {
  const infoAksesAset = document.getElementById('infoAksesAset');
  if (!infoAksesAset) return;

  const isDevAktif = apakahDeveloperAktif(sesi);
  infoAksesAset.classList.remove('akses-dev', 'akses-user');

  if (!sesi.sudahLogin) {
    infoAksesAset.innerHTML = '<span><strong>Mode Tamu:</strong> Anda dapat melihat katalog &amp; membaca detail <strong>Lisensi</strong>. Login untuk membeli atau mendownload aset. Upload aset produksi game khusus akun <strong>Developer</strong>.</span>';
  } else if (isDevAktif) {
    infoAksesAset.classList.add('akses-dev');
    infoAksesAset.innerHTML = '<span><strong>Akses Developer Aktif (' + escapeHtml(sesi.username) + '):</strong> Anda dapat melihat katalog, membaca detail <strong>Lisensi</strong>, dan mendownload aset. Upload aset produksi game tersedia untuk akun Developer (fitur menyusul).</span>';
  } else if (sesi.role === 'developer') {
    infoAksesAset.classList.add('akses-user');
    infoAksesAset.innerHTML = '<span><strong>Mode User Aktif (' + escapeHtml(sesi.username) + '):</strong> Anda dapat melihat katalog &amp; membaca detail <strong>Lisensi</strong> dan mendownload aset. Upload aset produksi game khusus <strong>Mode Developer</strong> - klik badge akun di kanan atas untuk beralih.</span>';
  } else {
    infoAksesAset.classList.add('akses-user');
    infoAksesAset.innerHTML = '<span><strong>Akun User Biasa (' + escapeHtml(sesi.username) + '):</strong> Anda dapat melihat katalog &amp; membaca detail <strong>Lisensi</strong> dan mendownload aset. Upload aset produksi game khusus akun <strong>Developer</strong>.</span>';
  }
}

// tabel event khusus Developer yang sudah didaftarkan (DevHub.html)
function muatDataDevHub(username) {
  const tabelEventDev = document.getElementById('tabelEventDev');
  if (!tabelEventDev) return;

  const semuaEv = ambilEventTerdaftar(username).filter(function (ev) {
    return ev.akses === 'developer';
  });

  if (semuaEv.length === 0) {
    tabelEventDev.innerHTML = '<tr><td colspan="4" class="teks-redup">Belum ada event Developer yang didaftarkan. Daftar lewat halaman <a href="Event.html" style="color: var(--aksen);">Event &amp; Jam</a>.</td></tr>';
  } else {
    tabelEventDev.innerHTML = semuaEv.map(function (ev) {
      return (
        '<tr>' +
        '<td><strong>' + escapeHtml(ev.nama) + '</strong></td>' +
        '<td><span class="badge-akses badge-akses-dev">Khusus Developer</span></td>' +
        '<td>' + escapeHtml(ev.tanggal) + '</td>' +
        '<td><span class="badge-aktif">Terdaftar</span></td>' +
        '</tr>'
      );
    }).join('');
  }
}

// tambah game baru di DevHub.html (lengkap dengan tag genre)
function sisipkanBarisGameDev(tabelGameDev, judul, genre, jenis, harga) {
  const baris = document.createElement('tr');
  baris.innerHTML =
    '<td><strong>' + escapeHtml(judul) + '</strong> (' + escapeHtml(jenis) + ') <span class="tag-genre tag-genre-statis">#' + escapeHtml(genre) + '</span></td>' +
    '<td><button class="badge-aktif tombol-status" onclick="ubahStatusGame(this)">Tayang</button></td>' +
    '<td>' + escapeHtml(harga) + '</td>' +
    '<td>1 orang</td>' +
    '<td>0 pembeli</td>' +
    '<td>Rp 0</td>';
  tabelGameDev.prepend(baris);
}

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

    sisipkanBarisGameDev(tabelGameDev, judul, genre, jenis, harga);
    formPublishGame.reset();
    alert('Game "' + judul + '" (#' + genre + ') berhasil ditambahkan.');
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
// ============================================================
// SYARAT LISENSI ASET (PasarAset.html)
// ============================================================
const DATA_LISENSI = {
  komersial: {
    judul: 'Lisensi Komersial Standar IndieArc',
    badge: 'Komersial • Bebas Royalti',
    badgeKelas: 'badge-akses-dev',
    namaFileUnduh: 'lisensi-komersial-indiearc.txt',
    file: 'lisensi/lisensi-komersial.txt',
    ringkasan: [
      { tipe: 'boleh', teks: '✓ Boleh untuk proyek pribadi & komersial' },
      { tipe: 'boleh', teks: '✓ Bebas royalti & boleh dimodifikasi' },
      { tipe: 'dilarang', teks: '✕ Dilarang jual ulang file mentah aset' },
      { tipe: 'dilarang', teks: '✕ Tidak boleh klaim sebagai pencipta asli' }
    ],
    fallbackTeks:
      '============================================================\n' +
      'LISENSI KOMERSIAL STANDAR INDIEARC (ROYALTY-FREE)\n' +
      'Versi 1.0 - Berlaku untuk Aset Berbayar di Pasar Aset IndieArc\n' +
      '============================================================\n\n' +
      '1. HAK PENGGUNAAN YANG DIBERIKAN\n' +
      '   - Boleh digunakan untuk proyek game pribadi, edukasi, maupun komersial tanpa batas jumlah rilis.\n' +
      '   - Bebas royalti (Royalty-Free): tidak ada potongan pendapatan setelah pembelian satu kali.\n' +
      '   - Boleh dimodifikasi, diedit, dikonversi format, dan digabungkan ke dalam engine game (Godot, Unity, Unreal, dll.).\n\n' +
      '2. BATASAN & LARANGAN\n' +
      '   - DILARANG menjual ulang, menyewakan, atau membagikan ulang file mentah aset secara terpisah (sebagai paket aset baru).\n' +
      '   - DILARANG mengklaim diri sebagai pencipta asli aset mentah.\n' +
      '   - Lisensi berlaku untuk 1 akun Developer / 1 studio pembeli dan tidak dapat dipindahtangankan.\n\n' +
      '3. ATRIBUSI (KREDIT)\n' +
      '   - Atribusi kepada pembuat aset tidak wajib untuk lisensi komersial, namun sangat dianjurkan di halaman kredit game.\n\n' +
      '4. CATATAN SIMULASI\n' +
      '   - Dokumen lisensi ini merupakan standar simulasi untuk proyek web statis IndieArc Demo.'
  },
  cc0: {
    judul: 'Lisensi Creative Commons Zero (CC0 1.0)',
    badge: 'CC0 1.0 • Gratis & Public Domain',
    badgeKelas: 'badge-akses-umum',
    namaFileUnduh: 'lisensi-cc0-indiearc.txt',
    file: 'lisensi/lisensi-cc0.txt',
    ringkasan: [
      { tipe: 'boleh', teks: '✓ 100% Gratis (pribadi & komersial)' },
      { tipe: 'boleh', teks: '✓ Bebas modifikasi, remix & distribusi' },
      { tipe: 'boleh', teks: '✓ Tanpa kewajiban atribusi / kredit' },
      { tipe: 'dilarang', teks: '✕ Disediakan apa adanya (tanpa garansi)' }
    ],
    fallbackTeks:
      '============================================================\n' +
      'LISENSI CREATIVE COMMONS ZERO (CC0 1.0 - PUBLIC DOMAIN)\n' +
      'Berlaku untuk Aset Sumbangan Komunitas Gratis di IndieArc\n' +
      '============================================================\n\n' +
      '1. HAK PENGGUNAAN YANG DIBERIKAN\n' +
      '   - 100% Gratis untuk digunakan pada proyek pribadi, tugas kuliah, game jam, maupun game komersial.\n' +
      '   - Boleh disalin, dimodifikasi, di-remix, dan didistribusikan kembali dalam bentuk game jadi maupun proyek terbuka.\n' +
      '   - Tidak ada kewajiban membayar royalti atau biaya lisensi apa pun.\n\n' +
      '2. ATRIBUSI (KREDIT)\n' +
      '   - Tidak diwajibkan mencantumkan kredit/atribusi kepada kontributor asli.\n' +
      '   - Meski tidak wajib, mencantumkan nama kontributor komunitas tetap sangat dihargai.\n\n' +
      '3. PENAFIAN (DISCLAIMER)\n' +
      '   - Aset disediakan "apa adanya" (AS-IS) oleh kontributor komunitas tanpa garansi tertulis maupun tersirat.\n' +
      '   - Pembuat aset tidak bertanggung jawab atas kendala teknis yang timbul saat integrasi ke proyek pengguna.\n\n' +
      '4. CATATAN SIMULASI\n' +
      '   - Dokumen lisensi ini mengikuti ringkasan Creative Commons CC0 1.0 untuk proyek web statis IndieArc Demo.'
  }
};

const modalLisensi = document.getElementById('modalLisensi');
const btnTutupLisensi = document.getElementById('btnTutupLisensi');
const btnSalinLisensi = document.getElementById('btnSalinLisensi');
const btnUnduhLisensi = document.getElementById('btnUnduhLisensi');
let lisensiAktifSaatIni = null;

async function bukaLisensi(kodeLisensi, namaAset) {
  if (!modalLisensi) return;

  const info = DATA_LISENSI[kodeLisensi] || DATA_LISENSI.komersial;
  lisensiAktifSaatIni = {
    info: info,
    teks: info.fallbackTeks
  };

  const judulEl = document.getElementById('judulModalLisensi');
  const badgeEl = document.getElementById('badgeModalLisensi');
  const namaAsetEl = document.getElementById('namaAsetLisensi');
  const ringkasanEl = document.getElementById('ringkasanLisensi');
  const kotakTeks = document.getElementById('isiTeksLisensi');

  if (judulEl) judulEl.textContent = info.judul;
  if (badgeEl) {
    badgeEl.textContent = info.badge;
    badgeEl.className = 'badge-akses ' + info.badgeKelas;
  }
  if (namaAsetEl) {
    namaAsetEl.textContent = namaAset ? 'Aset: ' + namaAset : '';
  }
  if (ringkasanEl) {
    ringkasanEl.innerHTML = info.ringkasan.map(function (item) {
      return '<div class="poin-lisensi ' + item.tipe + '">' + escapeHtml(item.teks) + '</div>';
    }).join('');
  }

  if (kotakTeks) kotakTeks.textContent = 'Memuat dokumen lisensi...';
  modalLisensi.showModal();

  try {
    const respon = await fetch(info.file);
    if (!respon.ok) throw new Error('Status bukan OK');
    const teksFile = await respon.text();
    if (teksFile && teksFile.trim().length > 0) {
      lisensiAktifSaatIni.teks = teksFile.trim();
      if (kotakTeks) kotakTeks.textContent = lisensiAktifSaatIni.teks;
      return;
    }
  } catch (err) {
    // Fallback mulus agar tetap berfungsi 100% saat dibuka langsung lewat file://
  }

  if (kotakTeks) kotakTeks.textContent = info.fallbackTeks;
}

if (btnTutupLisensi && modalLisensi) {
  btnTutupLisensi.addEventListener('click', function () {
    modalLisensi.close();
  });
}

if (btnSalinLisensi) {
  btnSalinLisensi.addEventListener('click', function () {
    if (!lisensiAktifSaatIni) return;
    const teks = lisensiAktifSaatIni.teks;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(teks).then(function () {
        alert('Teks lisensi berhasil disalin ke clipboard!');
      }).catch(function () {
        alert('Salin manual dari kotak teks lisensi.');
      });
    } else {
      alert('Browser tidak mendukung salin otomatis. Silakan salin teks dari kotak lisensi.');
    }
  });
}

if (btnUnduhLisensi) {
  btnUnduhLisensi.addEventListener('click', function () {
    if (!lisensiAktifSaatIni) return;
    const blob = new Blob([lisensiAktifSaatIni.teks], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = lisensiAktifSaatIni.info.namaFileUnduh;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  });
}

// jalankan setelah seluruh fungsi & elemen siap
perbaruiTampilanAkun();
