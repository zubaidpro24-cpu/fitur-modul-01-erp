
{
  const $ = (id) => document.getElementById(id);
  const aman = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const akar = document.documentElement;
  const cari = (k) => SISTEM.find((s) => s.k === k);
  const kode = (s, i) => s.k.toUpperCase() + '-' + String(s.hal[i][3] || i + 1).padStart(2, '0');
  const posisi = {}, bingkai = {};
  let kini = 'beranda';
  const NAMA_STATUS = { baru: 'Baru', ubah: 'Diubah', tetap: 'Tetap', dok: 'Alur dan peta' };
  const status = (s, h) => ['baru', 'ubah', 'tetap'].find((j) => STATUS[s.k][j].split(' ').includes(h[0])) || 'dok';
  let saringan = '';
  $('tab').innerHTML = '<button data-buka="beranda">Beranda</button>'
    + SISTEM.map((s) => `<button data-buka="${s.k}" data-k="${s.k}"><span class="kode">${s.k.toUpperCase()}</span>${aman(s.nama)}</button>`).join('')
    + '<button data-buka="panduan">Panduan</button>';
  const blok = (k, tambah = '') => {
    const s = cari(k);
    return `<button class="blok ${tambah}" data-k="${k}" data-buka="${k}"><b>${k.toUpperCase()}</b><strong>${aman(s.nama)}</strong><span>${SAMBUNGAN[k]}</span><em>Buka ${s.hal.length} halaman</em></button>`;
  };
  $('peta').innerHTML = blok('s1') + '<i class="pan"></i><div class="stok"><strong>Gudang PUSAT</strong><span>Stok utama</span></div><i class="pan"></i>'
    + `<div class="dua">${blok('s2')}${blok('s4')}</div>` + blok('s3', 'pantau');
  const daftarHal = (s, saring = '', jenis = '') => s.hal.map((h, i) => [h, kode(s, i)])
    .filter(([h]) => !jenis || status(s, h) === jenis)
    .filter(([h, kd]) => (kd + ' ' + h[1] + ' ' + h[2] + ' ' + s.nama).toLowerCase().includes(saring))
    .map(([h, kd]) => `<li><button data-buka="${s.k}" data-hal="${h[0]}"><b>${kd}</b><span>${aman(h[1])}</span><i class="st ${status(s, h)}">${NAMA_STATUS[status(s, h)]}</i></button></li>`).join('');
  const gambarDaftar = () => {
    const q = $('cari').value.trim().toLowerCase();
    $('daftar').innerHTML = SISTEM.map((s) => {
      const isi = daftarHal(s, q, saringan);
      return isi && `<div class="grup" data-k="${s.k}"><h3><span class="kode">${s.k.toUpperCase()}</span>${aman(s.nama)}</h3><ul>${isi}</ul></div>`;
    }).join('') || '<p>Tidak ada halaman yang cocok. Coba kata lain, atau tekan Semua.</p>';
  };
  $('cari').addEventListener('input', gambarDaftar);
  const hitung = (s, j) => s.hal.filter((h) => status(s, h) === j).length;
  const jumlah = (j) => SISTEM.reduce((a, s) => a + (j ? hitung(s, j) : s.hal.length), 0);
  $('u-judul').textContent = `${jumlah('baru')} halaman baru dan ${jumlah('ubah')} halaman diubah`;
  $('batang').innerHTML = SISTEM.map((s) => `<div class="baris"><span><span class="kode" data-k="${s.k}">${s.k.toUpperCase()}</span> ${aman(s.nama)}</span><div>`
    + Object.keys(NAMA_STATUS).map((j) => hitung(s, j) && `<i class="${j}" style="flex:${hitung(s, j)}" title="${NAMA_STATUS[j]}: ${hitung(s, j)} halaman">${hitung(s, j)}</i>`).filter(Boolean).join('') + '</div></div>').join('');
  const gambarSaring = () => {
    $('saring').innerHTML = [['', 'Semua'], ...Object.entries(NAMA_STATUS)].map(([j, n]) => `<button data-saring="${j}" aria-pressed="${j === saringan}">${j ? `<i class="${j}"></i>` : ''}${n} <b>${jumlah(j)}</b></button>`).join('');
  };
  $('saring').addEventListener('click', (e) => {
    const b = e.target.closest('[data-saring]');
    if (!b) return;
    saringan = b.dataset.saring;
    gambarSaring();
    gambarDaftar();
    $('saring').querySelector('[aria-pressed=true]').focus();
  });
  gambarSaring();
  gambarDaftar();
  const langkah = (s) => `<ol class="langkah">${s.langkah.map((l) => `<li>${aman(l)}</li>`).join('')}</ol><p><b>Hasilnya:</b> ${aman(s.hasil)}</p>`;
  $('coba').innerHTML = SISTEM.map((s, i) => `<details data-k="${s.k}" ${i ? '' : 'open'}><summary><span class="kode">${s.k.toUpperCase()}</span>${aman(s.coba)}</summary><div>${langkah(s)}<button class="utama" data-buka="${s.k}" data-hal="${s.mulai}">Mulai di ${aman(s.hal.find((h) => h[0] === s.mulai)[1])}</button></div></details>`).join('');
  const ingat = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) { return null; } };
  const media = matchMedia('(prefers-color-scheme:dark)');
  const temaPenampil = () => akar.dataset.theme || (media.matches ? 'dark' : 'light');
  let tema = ingat('rangkuman-tema') || temaPenampil();
  const kirim = (k, pesan) => bingkai[k]?.siap && bingkai[k].el.contentWindow.postMessage({ kerangka: 1, ...pesan }, '*');
  const pasangTema = (t, simpan) => {
    tema = t;
    akar.toggleAttribute('data-gelap', t === 'dark');
    $('tema').textContent = t === 'dark' ? 'Terang' : 'Gelap';
    if (simpan) ingat('rangkuman-tema', t);
    dispatchEvent(new Event('ganti-tema'));
    for (const k in bingkai) kirim(k, { jenis: 'tema', tema: t });
  };
  $('tema').onclick = () => pasangTema(tema === 'dark' ? 'light' : 'dark', true);
  const ikut = () => { if (!ingat('rangkuman-tema')) pasangTema(temaPenampil()); };
  media.addEventListener('change', ikut);
  new MutationObserver(ikut).observe(akar, { attributes: true, attributeFilter: ['data-theme'] });
  pasangTema(tema);
  let jam;
  const kabar = (t) => { $('pesan').textContent = t; clearTimeout(jam); jam = setTimeout(() => { $('pesan').textContent = ''; }, 5000); };
  const muat = (s) => {
    const el = document.createElement('iframe');
    el.src = `sistem/${s.k}.html`;
    el.title = `${s.k.toUpperCase()} ${s.nama}`;
    const tirai = document.createElement('div');
    tirai.className = 'muat';
    tirai.innerHTML = `<p>Membuka ${aman(s.nama)}…</p>`;
    $('isi').insertBefore(el, $('laci'));
    $('isi').insertBefore(tirai, $('laci'));
    bingkai[s.k] = { el, tirai, siap: false, tuju: null };
    setTimeout(() => {
      if (!bingkai[s.k].siap) tirai.innerHTML = `<p>${aman(s.nama)} belum terbuka. Muat ulang halaman ini, atau buka <a href="${s.url}">artifact aslinya</a>.</p>`;
    }, 12000);
  };
  const catat = () => {
    const s = cari(kini), h = s && posisi[kini];
    const tuju = '#' + (h ? kode(s, s.hal.findIndex((x) => x[0] === h)).toLowerCase() : kini);
    if (location.hash !== tuju) history.replaceState(null, '', tuju);
  };
  const pita = () => {
    const s = cari(kini);
    $('pita').hidden = !s;
    if (!s) return delete $('bilah').dataset.k;
    $('bilah').dataset.k = $('laci').dataset.k = s.k;
    if ($('p-hal').dataset.k !== s.k) {
      $('p-hal').dataset.k = s.k;
      $('p-hal').innerHTML = s.hal.map((h, i) => `<option value="${h[0]}">${kode(s, i)} ${aman(h[1])}</option>`).join('');
    }
    if (posisi[s.k]) $('p-hal').value = posisi[s.k];
    if (!$('laci').hidden) laci();
  };
  const buka = (tuju, hal) => {
    const s = cari(tuju);
    kini = s ? tuju : tuju === 'panduan' ? 'panduan' : 'beranda';
    $('beranda').hidden = kini !== 'beranda';
    $('panduan').hidden = kini !== 'panduan';
    if (!s) tutup();
    if (s && !bingkai[kini]) muat(s);
    for (const k in bingkai) {
      bingkai[k].el.classList.toggle('sembunyi', k !== kini);
      bingkai[k].tirai.hidden = k !== kini || bingkai[k].siap;
    }
    if (s && hal) {
      if (bingkai[kini].siap) minta(kini, hal);
      else bingkai[kini].tuju = hal;
    }
    for (const b of $('tab').children) {
      if (b.dataset.buka === kini) { b.setAttribute('aria-current', 'page'); b.scrollIntoView({ block: 'nearest', inline: 'center' }); }
      else b.removeAttribute('aria-current');
    }
    pita();
    if (!s || (posisi[kini] && !hal)) catat();
  };
  const minta = (k, hal) => { bingkai[k].minta = hal; kirim(k, { jenis: 'buka', id: hal }); };
  const laci = () => {
    const s = cari(kini), h = s.hal.find((x) => x[0] === posisi[kini]);
    $('laci').innerHTML = `<div class="atas"><h2>Panduan ${s.k.toUpperCase()}<br>${aman(s.nama)}</h2><button data-tutup>Tutup</button></div>
      ${h ? `<section class="sini"><p><span class="kode">${kode(s, s.hal.indexOf(h))}</span></p><h3>${aman(h[1])}</h3><p>${aman(h[2])}</p></section>` : ''}
      <section><h3>${aman(s.coba)}</h3>${langkah(s)}</section>
      <section><h3>Mengulang dari awal</h3><p>${aman(s.reset)}.</p></section>
      <p class="kecil">Asal: <a href="${s.url}">${aman(s.asal)}</a></p>`;
  };
  const tutup = () => { $('laci').hidden = true; $('p-panduan').setAttribute('aria-expanded', 'false'); };
  $('p-panduan').onclick = () => {
    if (!$('laci').hidden) return tutup();
    $('laci').hidden = false;
    $('laci').scrollTop = 0;
    $('p-panduan').setAttribute('aria-expanded', 'true');
    laci();
  };
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('laci').hidden) { tutup(); $('p-panduan').focus(); } });
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-tutup]')) { tutup(); $('p-panduan').focus(); return; }
    const b = e.target.closest('[data-buka]');
    if (!b) return;
    if (b.closest('#laci') && innerWidth < 900) tutup();
    buka(b.dataset.buka, b.dataset.hal);
  });
  $('p-hal').onchange = (e) => minta(kini, e.target.value);
  let unduhan;
  const ambilUnduhan = () => (unduhan ||= Promise.resolve(window.claude?.use?.('downloads')).catch(() => null));
  ambilUnduhan();
  addEventListener('message', async (e) => {
    const k = Object.keys(bingkai).find((x) => bingkai[x].el.contentWindow === e.source), p = e.data;
    if (!k || !p || p.rangkuman !== k) return;
    const b = bingkai[k], s = cari(k);
    const jawab = (isi) => e.source.postMessage({ kerangka: 1, jenis: 'jawab', id: p.id, ...isi }, '*');
    if (p.jenis === 'siap') {
      b.siap = true;
      b.tirai.hidden = true;
      kirim(k, { jenis: 'tema', tema });
      if (b.tuju) { minta(k, b.tuju); b.tuju = null; }
    } else if (p.jenis === 'halaman') {
      if (!s.hal.some((h) => h[0] === p.id) || (b.minta && !p.jawaban)) return;
      posisi[k] = p.id;
      if (b.minta && b.minta !== p.id && k === 's2') kabar('Peran yang dipilih tidak bisa membuka halaman itu. Ganti Masuk sebagai ke Demo (semua akses).');
      b.minta = null;
      if (k === kini) { pita(); catat(); }
    } else if (p.jenis === 'cek-unduh') {
      jawab({ hasil: !!(await ambilUnduhan()) });
    } else if (p.jenis === 'unduh') {
      try { jawab({ hasil: await (await ambilUnduhan()).save({ filename: p.filename, data: p.data }) }); }
      catch (x) { jawab({ gagal: x?.code || 'error' }); }
    }
  });
  window.rangkuman = { buka, kode: (k, hal) => { const s = cari(k); return kode(s, s.hal.findIndex((h) => h[0] === hal)); }, gelap: () => tema === 'dark' };
  const dariAlamat = () => {
    const alamat = location.hash.slice(1), m = alamat.match(/^(s[1-4])(?:-(\d\d))?$/);
    if (!m) return buka(alamat);
    const s = cari(m[1]);
    buka(m[1], m[2] && s.hal.find((h, i) => kode(s, i).toLowerCase() === alamat)?.[0]);
  };
  addEventListener('hashchange', dariAlamat);
  dariAlamat();
}
