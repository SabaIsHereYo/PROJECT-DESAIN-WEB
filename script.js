const AKUN_BAWAAN = [
  { username: 'IndieStudio_ID', password: 'dev123', role: 'developer', label: 'Developer' },
  { username: 'Budi_Gamer', password: 'user123', role: 'user', label: 'User' },
  { username: 'admin', password: 'admin123', role: 'developer', label: 'Developer' }
];

function ambilData(kunci, nilaiDefault) {
  try {
    const mentah = localStorage.getItem(kunci);
    return mentah ? JSON.parse(mentah) : nilaiDefault;
  } catch (e) {
    return nilaiDefault;
  }
}

function simpanData(kunci, nilai) {
  localStorage.setItem(kunci, JSON.stringify(nilai));
}

function escapeHtml(teks) {
  return String(teks)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function aturModalBootstrap(elModal, aksi) {
  if (!elModal || !window.bootstrap || !bootstrap.Modal) return;
  const instansi = bootstrap.Modal.getOrCreateInstance(elModal);
  aksi === 'buka' ? instansi.show() : instansi.hide();
}

function ambilDaftarAkun() {
  const tersimpan = ambilData('indiearc_accounts', []);
  const bawaan = AKUN_BAWAAN.filter(b =>
    !tersimpan.some(t => t.username.toLowerCase() === b.username.toLowerCase())
  );
  return tersimpan.concat(bawaan);
}

function ambilSesi() {
  return ambilData('indiearc_sesi', {
    username: 'Tamu',
    role: 'guest',
    mode: 'user',
    sudahLogin: false
  });
}

function simpanSesi(sesiBaru) {
  simpanData('indiearc_sesi', sesiBaru);
}

function apakahDeveloperAktif(sesi) {
  return Boolean(sesi && sesi.sudahLogin && sesi.role === 'developer' && sesi.mode === 'developer');
}

function perbaruiTampilanAkun() {
  const sesi = ambilSesi();
  const isDev = apakahDeveloperAktif(sesi);

  const btnMode = document.getElementById('btnMode');
  if (btnMode) {
    btnMode.classList.remove('mode-tamu', 'mode-dev');
    if (!sesi.sudahLogin) {
      btnMode.textContent = 'Belum Login';
      btnMode.classList.add('mode-tamu');
      btnMode.title = 'Klik untuk login';
    } else if (isDev) {
      btnMode.textContent = 'Developer: ' + sesi.username;
      btnMode.classList.add('mode-dev');
      btnMode.title = 'Klik untuk lihat tampilan User';
    } else {
      btnMode.textContent = 'User: ' + sesi.username;
      btnMode.title = sesi.role === 'developer' ? 'Klik untuk kembali ke tampilan Developer' : 'Akun User';
    }
  }

  const linkAuth = document.getElementById('linkAuth');
  if (linkAuth) {
    if (sesi.sudahLogin) {
      linkAuth.textContent = 'Logout';
      linkAuth.href = '#';
      linkAuth.onclick = function (e) {
        e.preventDefault();
        localStorage.removeItem('indiearc_sesi');
        alert('Berhasil logout.');
        window.location.href = 'Index.html';
      };
    } else {
      linkAuth.textContent = 'Login';
      linkAuth.href = 'Index.html';
    }
  }

  const linkDevHub = document.getElementById('linkDevHub');
  if (linkDevHub) {
    linkDevHub.classList.toggle('terkunci', !isDev);
    linkDevHub.title = isDev ? 'Dashboard Developer' : 'Khusus akun Developer';
  }

  const sapaanToko = document.getElementById('sapaanToko');
  if (sapaanToko) {
    sapaanToko.textContent = (sesi.sudahLogin ? 'Login sebagai ' + sesi.username : 'Belum login') +
      '. Pilih game atau demo di bawah.';
  }

  const pesanBukanDev = document.getElementById('pesanBukanDev');
  const kontenDevHub = document.getElementById('kontenDevHub');
  if (pesanBukanDev && kontenDevHub) {
    pesanBukanDev.classList.toggle('d-none', isDev);
    kontenDevHub.classList.toggle('d-none', !isDev);

    if (isDev) {
      const namaStudio = document.getElementById('namaStudioDev');
      if (namaStudio) namaStudio.textContent = sesi.username;
      muatDataDevHub(sesi.username);
    } else {
      const judul = document.getElementById('judulAksesDev');
      const deskripsi = document.getElementById('deskripsiAksesDev');
      if (!sesi.sudahLogin) {
        if (judul) judul.textContent = 'Halaman Khusus Developer';
        if (deskripsi) deskripsi.textContent = 'Anda belum login. Silakan login menggunakan akun Developer untuk membuka halaman ini.';
      } else if (sesi.role !== 'developer') {
        if (judul) judul.textContent = 'Akses Ditolak';
        if (deskripsi) deskripsi.textContent = `Akun "${sesi.username}" adalah akun User. Gunakan akun Developer untuk membuka Dev Hub.`;
      } else {
        if (judul) judul.textContent = 'Tampilan User Aktif';
        if (deskripsi) deskripsi.textContent = 'Anda sedang memakai tampilan User. Klik tombol akun di kanan atas untuk kembali ke tampilan Developer.';
      }
    }
  }

  perbaruiTampilanEvent(sesi);
  perbaruiTampilanPasarAset(sesi);
}

const btnMode = document.getElementById('btnMode');
if (btnMode) {
  btnMode.addEventListener('click', function () {
    const sesi = ambilSesi();
    if (!sesi.sudahLogin) {
      alert('Anda belum login. Silakan login terlebih dahulu.');
      window.location.href = 'Index.html';
      return;
    }
    if (sesi.role !== 'developer') {
      alert(`Akun "${sesi.username}" terdaftar sebagai User.`);
      return;
    }
    sesi.mode = sesi.mode === 'developer' ? 'user' : 'developer';
    simpanSesi(sesi);
    alert(sesi.mode === 'developer' ? 'Kembali ke tampilan Developer.' : 'Beralih ke tampilan User.');
    perbaruiTampilanAkun();
  });
}

const modalBerita = document.getElementById('modalBerita');
const btnBukaBerita = document.getElementById('btnBukaBerita');
if (btnBukaBerita && modalBerita) {
  btnBukaBerita.addEventListener('click', () => aturModalBootstrap(modalBerita, 'buka'));
}

const btnLikeBerita = document.getElementById('btnLikeBerita');
const jumlahLike = document.getElementById('jumlahLike');
const ikonHatiBerita = document.getElementById('ikonHatiBerita');
let sudahLike = false;

if (btnLikeBerita && jumlahLike) {
  btnLikeBerita.addEventListener('click', function () {
    const angka = parseInt(jumlahLike.textContent, 10);
    sudahLike = !sudahLike;
    jumlahLike.textContent = sudahLike ? angka + 1 : angka - 1;
    btnLikeBerita.classList.toggle('tombol-utama', sudahLike);
    btnLikeBerita.classList.toggle('tombol-sekunder', !sudahLike);
    if (ikonHatiBerita) ikonHatiBerita.classList.toggle('hati-aktif', sudahLike);
  });
}

const formKomentar = document.getElementById('formKomentar');
if (formKomentar) {
  formKomentar.addEventListener('submit', function (e) {
    e.preventDefault();
    const input = document.getElementById('inputKomentar');
    const daftar = document.getElementById('daftarKomentar');
    const isi = input.value.trim();
    if (!isi || !daftar) return;

    const sesi = ambilSesi();
    const nama = sesi.sudahLogin ? sesi.username : 'Tamu';
    const item = document.createElement('article');
    item.className = 'p-3 rounded border border-secondary-subtle bg-dark small';
    item.innerHTML = `<strong>${escapeHtml(nama)}:</strong> ${escapeHtml(isi)}`;
    daftar.prepend(item);
    input.value = '';
    alert('Komentar terkirim!');
  });
}

let kategoriAktif = 'semua';
let genreAktif = 'semua';

function terapkanFilterKatalog() {
  const cariGame = document.getElementById('cariGame');
  const kataKunci = cariGame ? cariGame.value.trim().toLowerCase() : '';
  const items = document.querySelectorAll('.item-filter');
  let jumlahTampil = 0;

  items.forEach(item => {
    const kat = item.dataset.kategori || '';
    const genres = (item.dataset.genre || '').toLowerCase().split(' ').filter(Boolean);
    const judul = (item.dataset.judul || '').toLowerCase();

    const cocok = (kategoriAktif === 'semua' || kat === kategoriAktif) &&
      (genreAktif === 'semua' || genres.includes(genreAktif)) &&
      (!kataKunci || judul.includes(kataKunci) || genres.some(g => g.includes(kataKunci)));

    item.classList.toggle('d-none', !cocok);
    if (cocok) jumlahTampil++;
  });

  const pesanKosong = document.getElementById('pesanKosongToko');
  if (pesanKosong) pesanKosong.classList.toggle('d-none', jumlahTampil > 0);
}

document.querySelectorAll('.tombol-filter').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.tombol-filter').forEach(b => b.classList.remove('aktif'));
    btn.classList.add('aktif');
    kategoriAktif = btn.dataset.kategori || 'semua';
    terapkanFilterKatalog();
  });
});

function pilihGenre(genre) {
  genreAktif = genre || 'semua';
  document.querySelectorAll('.tombol-genre').forEach(btn => {
    btn.classList.toggle('aktif', btn.dataset.genre === genreAktif);
  });
  terapkanFilterKatalog();
}

document.querySelectorAll('.tombol-genre').forEach(btn => {
  btn.addEventListener('click', () => pilihGenre(btn.dataset.genre));
});

document.querySelectorAll('.tag-genre[data-genre]').forEach(tag => {
  tag.addEventListener('click', () => {
    const g = tag.dataset.genre;
    pilihGenre(genreAktif === g ? 'semua' : g);
  });
});

const cariGame = document.getElementById('cariGame');
if (cariGame) cariGame.addEventListener('input', terapkanFilterKatalog);

function toggleWishlist(tombol, namaGame) {
  const disukai = tombol.classList.toggle('disukai');
  tombol.innerHTML = disukai ? '&#9829;' : '&#9825;';
  alert(`"${namaGame}" ${disukai ? 'ditambahkan ke' : 'dihapus dari'} Wishlist.`);
}

function simpanTransaksi(nama, kategori, harga) {
  const daftar = ambilData('indiearc_history', []);
  daftar.unshift({
    id: '#ARC-' + Math.floor(1030 + Math.random() * 8900),
    nama,
    kategori,
    tanggal: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
    harga
  });
  simpanData('indiearc_history', daftar);
}

function beliItem(nama, kategori, harga) {
  const sesi = ambilSesi();
  if (!sesi.sudahLogin) {
    alert('Silakan login terlebih dahulu sebelum membeli.');
    window.location.href = 'Index.html';
    return;
  }
  if (confirm(`Akun: ${sesi.username}\nBeli "${nama}" seharga ${harga}?`)) {
    simpanTransaksi(nama, kategori, harga);
    alert('Pembelian berhasil! Cek di halaman History.');
  }
}

function unduhItem(nama, kategori) {
  simpanTransaksi(nama, kategori, 'Gratis');
  alert(`Mengunduh "${nama}"...`);
}

const tabelHistory = document.getElementById('tabelHistory');
if (tabelHistory) {
  ambilData('indiearc_history', []).forEach(item => {
    const baris = document.createElement('tr');
    baris.innerHTML = `
      <td>${escapeHtml(item.id)}</td>
      <td><strong>${escapeHtml(item.nama)}</strong></td>
      <td>${escapeHtml(item.kategori)}</td>
      <td>${escapeHtml(item.tanggal)}</td>
      <td>${escapeHtml(item.harga)}</td>
      <td><button class="btn btn-sm tombol-sekunder" onclick="alert('Mengunduh ${escapeHtml(item.nama)}...')">Unduh</button></td>`;
    tabelHistory.prepend(baris);
  });
}

function ambilEventTerdaftar(username) {
  return (ambilData('indiearc_event_registrations', {}))[username.toLowerCase()] || [];
}

function perbaruiTampilanEvent(sesi) {
  const info = document.getElementById('infoAksesEvent');
  const tombolDev = document.querySelectorAll('[data-akses-event="developer"]');
  if (!info && !tombolDev.length) return;

  const isDev = apakahDeveloperAktif(sesi);
  const terdaftar = sesi.sudahLogin ? ambilEventTerdaftar(sesi.username) : [];
  const pengingat = sesi.sudahLogin ? ((ambilData('indiearc_pengingat', {}))[sesi.username.toLowerCase()] || []) : [];

  if (info) {
    info.classList.remove('akses-dev', 'akses-user');
    if (!sesi.sudahLogin) {
      info.innerHTML = '<span><strong>Belum Login:</strong> Event berlabel <strong>Khusus Developer</strong> hanya untuk akun Developer.</span>';
    } else if (isDev) {
      info.classList.add('akses-dev');
      info.innerHTML = `<span><strong>Akses Developer Aktif (${escapeHtml(sesi.username)}):</strong> Anda dapat mendaftar seluruh Event Developer &amp; Komunitas.</span>`;
    } else {
      info.classList.add('akses-user');
      info.innerHTML = `<span><strong>Mode User (${escapeHtml(sesi.username)}):</strong> Event Khusus Developer terkunci untuk akun User.</span>`;
    }
  }

  tombolDev.forEach(btn => {
    if (!btn.dataset.labelAsli) btn.dataset.labelAsli = btn.textContent.trim();
    const sudah = terdaftar.some(ev => ev.nama === btn.dataset.event);
    btn.classList.remove('tombol-terkunci');
    btn.disabled = false;

    if (sudah && isDev) {
      btn.textContent = 'Terdaftar (Dev)';
      btn.disabled = true;
    } else if (!isDev && sesi.sudahLogin) {
      btn.textContent = 'Khusus Developer';
      btn.classList.add('tombol-terkunci');
    } else {
      btn.textContent = btn.dataset.labelAsli;
    }
  });

  document.querySelectorAll('[data-akses-event="umum"]').forEach(btn => {
    if (!btn.dataset.labelAsli) btn.dataset.labelAsli = btn.textContent.trim();
    const sudah = terdaftar.some(ev => ev.nama === btn.dataset.event);
    btn.textContent = sudah ? 'Terdaftar' : btn.dataset.labelAsli;
    btn.disabled = sudah;
  });

  document.querySelectorAll('[data-pengingat]').forEach(btn => {
    const aktif = pengingat.includes(btn.dataset.pengingat);
    btn.textContent = aktif ? 'Diingatkan' : 'Ingatkan Saya';
    btn.disabled = aktif;
  });
}

function daftarEvent(tombol, namaEvent, aksesEvent = 'umum') {
  const sesi = ambilSesi();
  if (!sesi.sudahLogin) {
    alert(`Silakan login terlebih dahulu untuk mendaftar "${namaEvent}".`);
    window.location.href = 'Index.html';
    return;
  }
  if (aksesEvent === 'developer') {
    if (sesi.role !== 'developer') {
      alert(`Akses Ditolak! Event "${namaEvent}" khusus untuk akun Developer.`);
      return;
    }
    if (sesi.mode !== 'developer') {
      if (!confirm('Beralih ke Mode Developer sekarang untuk mendaftar?')) return;
      sesi.mode = 'developer';
      simpanSesi(sesi);
    }
  }

  const semua = ambilData('indiearc_event_registrations', {});
  const kunci = sesi.username.toLowerCase();
  const daftar = semua[kunci] || [];
  if (!daftar.some(ev => ev.nama === namaEvent)) {
    daftar.unshift({
      nama: namaEvent,
      akses: aksesEvent,
      tanggal: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
    });
    semua[kunci] = daftar;
    simpanData('indiearc_event_registrations', semua);
  }
  alert(`Berhasil mendaftar "${namaEvent}" atas nama ${sesi.username}.`);
  perbaruiTampilanAkun();
}

function aktifkanPengingat(tombol, namaGame) {
  const sesi = ambilSesi();
  if (!sesi.sudahLogin) {
    alert('Silakan login terlebih dahulu untuk mengaktifkan pengingat rilis.');
    window.location.href = 'Index.html';
    return;
  }
  const semua = ambilData('indiearc_pengingat', {});
  const kunci = sesi.username.toLowerCase();
  const daftar = semua[kunci] || [];
  if (!daftar.includes(namaGame)) {
    daftar.push(namaGame);
    semua[kunci] = daftar;
    simpanData('indiearc_pengingat', semua);
  }
  alert(`Pengingat rilis "${namaGame}" diaktifkan.`);
  perbaruiTampilanAkun();
}

function perbaruiTampilanPasarAset(sesi) {
  const info = document.getElementById('infoAksesAset');
  if (!info) return;
  const isDev = apakahDeveloperAktif(sesi);
  info.classList.remove('akses-dev', 'akses-user');

  if (!sesi.sudahLogin) {
    info.innerHTML = '<span><strong>Mode Tamu:</strong> Lihat katalog &amp; detail <strong>Lisensi</strong>. Login untuk membeli/mengunduh aset.</span>';
  } else if (isDev) {
    info.classList.add('akses-dev');
    info.innerHTML = `<span><strong>Akses Developer Aktif (${escapeHtml(sesi.username)}):</strong> Bebas cek Lisensi, unduh aset, dan kelola rilis Developer.</span>`;
  } else {
    info.classList.add('akses-user');
    info.innerHTML = `<span><strong>Mode User (${escapeHtml(sesi.username)}):</strong> Anda dapat melihat detail <strong>Lisensi</strong> dan mengunduh aset.</span>`;
  }
}

function muatDataDevHub(username) {
  const tabelEventDev = document.getElementById('tabelEventDev');
  if (!tabelEventDev) return;
  const daftar = ambilEventTerdaftar(username).filter(ev => ev.akses === 'developer');

  tabelEventDev.innerHTML = daftar.length === 0
    ? '<tr><td colspan="4" class="text-secondary">Belum ada event Developer yang didaftarkan. Daftar lewat <a href="Event.html" class="text-info">Event &amp; Jam</a>.</td></tr>'
    : daftar.map(ev => `
        <tr>
          <td><strong>${escapeHtml(ev.nama)}</strong></td>
          <td><span class="badge rounded-pill badge-akses-dev">Khusus Developer</span></td>
          <td>${escapeHtml(ev.tanggal)}</td>
          <td><span class="badge badge-aktif">Terdaftar</span></td>
        </tr>`).join('');
}

const formPublishGame = document.getElementById('formPublishGame');
const tabelGameDev = document.getElementById('tabelGameDev');
if (formPublishGame && tabelGameDev) {
  formPublishGame.addEventListener('submit', function (e) {
    e.preventDefault();
    const judul = document.getElementById('judulGameBaru').value.trim();
    const genre = document.getElementById('genreGameBaru').value;
    const jenis = document.getElementById('jenisRilisBaru').value;
    const harga = document.getElementById('hargaGameBaru').value.trim();

    const baris = document.createElement('tr');
    baris.innerHTML = `
      <td><strong>${escapeHtml(judul)}</strong> (${escapeHtml(jenis)}) <span class="badge rounded-pill tag-genre ms-1">#${escapeHtml(genre)}</span></td>
      <td><button class="badge badge-aktif tombol-status" onclick="ubahStatusGame(this)">Tayang</button></td>
      <td>${escapeHtml(harga)}</td>
      <td>1 orang</td>
      <td>0 pembeli</td>
      <td>Rp 0</td>`;
    tabelGameDev.prepend(baris);
    formPublishGame.reset();
    alert(`Game "${judul}" (#${genre}) berhasil ditambahkan.`);
  });
}

function ubahStatusGame(tombol) {
  const jadiDraft = tombol.textContent === 'Tayang';
  tombol.textContent = jadiDraft ? 'Draft' : 'Tayang';
  tombol.classList.toggle('badge-draft', jadiDraft);
}

const btnTarikSaldo = document.getElementById('btnTarikSaldo');
const saldoDev = document.getElementById('saldoDev');
if (btnTarikSaldo && saldoDev) {
  btnTarikSaldo.addEventListener('click', function () {
    if (saldoDev.textContent === 'Rp 0') return alert('Saldo sudah ditarik.');
    if (confirm(`Tarik saldo sebesar ${saldoDev.textContent}?`)) {
      saldoDev.textContent = 'Rp 0';
      alert('Penarikan saldo berhasil diproses.');
    }
  });
}

const formLogin = document.getElementById('formLogin');
if (formLogin) {
  formLogin.addEventListener('submit', function (e) {
    e.preventDefault();
    const user = document.getElementById('loginUsername').value.trim();
    const pass = document.getElementById('loginPassword').value;
    const akun = ambilDaftarAkun().find(a => a.username.toLowerCase() === user.toLowerCase());

    if (!akun) return alert('Username tidak ditemukan.');
    if (akun.password !== pass) return alert('Kata sandi salah.');

    simpanSesi({ username: akun.username, role: akun.role, mode: akun.role, sudahLogin: true });
    alert(`Berhasil masuk sebagai ${akun.username} (${akun.label}).`);
    window.location.href = akun.role === 'developer' ? 'DevHub.html' : 'Dashboard.html';
  });
}

const formRegister = document.getElementById('formRegister');
if (formRegister) {
  formRegister.addEventListener('submit', function (e) {
    e.preventDefault();
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value;
    const konfirmasi = document.getElementById('regKonfirmasi').value;
    const role = document.querySelector('input[name="roleRegister"]:checked').value;

    if (password !== konfirmasi) return alert('Konfirmasi kata sandi tidak sama.');
    if (ambilDaftarAkun().some(a => a.username.toLowerCase() === username.toLowerCase())) {
      return alert('Username sudah digunakan.');
    }

    const daftar = ambilData('indiearc_accounts', []);
    daftar.push({ username, password, role, label: role === 'developer' ? 'Developer' : 'User' });
    simpanData('indiearc_accounts', daftar);
    simpanSesi({ username, role, mode: role, sudahLogin: true });

    alert(`Pendaftaran berhasil! Selamat datang, ${username}.`);
    window.location.href = role === 'developer' ? 'DevHub.html' : 'Dashboard.html';
  });
}

const modalLupaSandi = document.getElementById('modalLupaSandi');
const linkLupaSandi = document.getElementById('linkLupaSandi');
const formLupaSandi = document.getElementById('formLupaSandi');

if (linkLupaSandi && modalLupaSandi) {
  linkLupaSandi.addEventListener('click', e => {
    e.preventDefault();
    aturModalBootstrap(modalLupaSandi, 'buka');
  });
}

if (formLupaSandi && modalLupaSandi) {
  formLupaSandi.addEventListener('submit', function (e) {
    e.preventDefault();
    const username = document.getElementById('resetUsername').value.trim();
    const sandiBaru = document.getElementById('resetPasswordBaru').value;
    const akun = ambilDaftarAkun().find(a => a.username.toLowerCase() === username.toLowerCase());
    if (!akun) return alert('Username tidak ditemukan.');

    const tersimpan = ambilData('indiearc_accounts', []);
    const idx = tersimpan.findIndex(a => a.username.toLowerCase() === akun.username.toLowerCase());
    const dataBaru = { username: akun.username, password: sandiBaru, role: akun.role, label: akun.label };

    idx !== -1 ? (tersimpan[idx] = dataBaru) : tersimpan.push(dataBaru);
    simpanData('indiearc_accounts', tersimpan);
    alert(`Kata sandi untuk ${akun.username} berhasil diubah!`);
    formLupaSandi.reset();
    aturModalBootstrap(modalLupaSandi, 'tutup');
  });
}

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
    fallbackTeks: 'LISENSI KOMERSIAL STANDAR INDIEARC (ROYALTY-FREE)\nBerlaku untuk Aset Berbayar di Pasar Aset IndieArc.'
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
    fallbackTeks: 'LISENSI CREATIVE COMMONS ZERO (CC0 1.0 - PUBLIC DOMAIN)\nBerlaku untuk Aset Sumbangan Komunitas Gratis di IndieArc.'
  }
};

const modalLisensi = document.getElementById('modalLisensi');
let lisensiAktifSaatIni = null;

async function bukaLisensi(kodeLisensi, namaAset) {
  if (!modalLisensi) return;
  const info = DATA_LISENSI[kodeLisensi] || DATA_LISENSI.komersial;
  lisensiAktifSaatIni = { info, teks: info.fallbackTeks };

  document.getElementById('judulModalLisensi').textContent = info.judul;
  const badge = document.getElementById('badgeModalLisensi');
  badge.textContent = info.badge;
  badge.className = 'badge rounded-pill ' + info.badgeKelas;
  document.getElementById('namaAsetLisensi').textContent = namaAset ? 'Aset: ' + namaAset : '';
  document.getElementById('ringkasanLisensi').innerHTML = info.ringkasan
    .map(i => `<div class="col-md-6"><div class="p-2 rounded poin-lisensi ${i.tipe}">${escapeHtml(i.teks)}</div></div>`)
    .join('');

  const kotakTeks = document.getElementById('isiTeksLisensi');
  kotakTeks.textContent = 'Memuat dokumen lisensi...';
  aturModalBootstrap(modalLisensi, 'buka');

  try {
    const res = await fetch(info.file);
    if (res.ok) {
      const teks = (await res.text()).trim();
      if (teks) lisensiAktifSaatIni.teks = teks;
    }
  } catch (e) {}

  kotakTeks.textContent = lisensiAktifSaatIni.teks;
}

const btnSalinLisensi = document.getElementById('btnSalinLisensi');
if (btnSalinLisensi) {
  btnSalinLisensi.addEventListener('click', () => {
    if (lisensiAktifSaatIni && navigator.clipboard) {
      navigator.clipboard.writeText(lisensiAktifSaatIni.teks)
        .then(() => alert('Teks lisensi berhasil disalin!'));
    }
  });
}

const btnUnduhLisensi = document.getElementById('btnUnduhLisensi');
if (btnUnduhLisensi) {
  btnUnduhLisensi.addEventListener('click', () => {
    if (!lisensiAktifSaatIni) return;
    const blob = new Blob([lisensiAktifSaatIni.teks], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = lisensiAktifSaatIni.info.namaFileUnduh;
    a.click();
    URL.revokeObjectURL(a.href);
  });
}

perbaruiTampilanAkun();
