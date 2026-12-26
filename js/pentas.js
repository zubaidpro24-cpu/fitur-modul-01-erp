
{
  const $ = (id) => document.getElementById(id);
  const kotak = (x, y, w, h, isi, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${isi}"/>`;
  const T = 'var(--lantai)';
  const dus = (x, y, w = 34, h = 26) => kotak(x, y, w, h, 'var(--dus)') + kotak(x + w * .7, y, w * .3, h, 'var(--dus2)') + kotak(x + w * .3, y, w * .16, h, '#f3d9b0');
  const orang = (x, y, rompi, arah = 1) => `<g transform="translate(${x} ${y}) scale(${arah} 1)">
    <path d="M-9 0V-34H9V0H2V-22H-2V0Z" fill="#26323d"/><path d="M-12-32V-60Q-12-68-4-68H4Q12-68 12-60V-32Z" fill="${rompi}"/>
    <path d="M-12-46H12V-41H-12Z" fill="#fff" opacity=".75"/><path d="M6-62L27-50 25-44 4-52Z" fill="${rompi}"/><circle cx="28" cy="-46" r="4.5" fill="#b97a50"/>
    <circle cy="-79" r="10" fill="#b97a50"/><path d="M-11-80Q-10-92 1-92 11-91 11-82L16-80H-11Z" fill="${rompi}"/></g>`;
  const meja = (x, w) => kotak(x, 262, w, 7, T, 2) + kotak(x + 8, 268, 6, 32, T) + kotak(x + w - 14, 268, 6, 32, T);
  const papan = (x, y, k, t) => `<g>${kotak(x, y, 40, 26, `var(--${k})`, 5)}<text x="${x + 20}" y="${y + 18.500}" text-anchor="middle" fill="var(--kon)">${t}</text></g>`;
  const roda = (x) => `<circle cx="${x}" cy="300" r="17" fill="#26323d"/><circle cx="${x}" cy="300" r="7" fill="#c3c8cc"/>`;
  const rak = () => {
    let h = '';
    for (const y of [186, 243, 299]) for (let i = 0; i < 5; i++) if ((i + y) % 7 !== 3 && !(y === 243 && i === 2)) h += dus(556 + i * 38, y - 27 + (i % 2) * 5, 33, 27 - (i % 2) * 5);
    for (const y of [186, 243]) h += kotak(544, y, 204, 6, 'var(--rak)');
    for (const x of [544, 742]) h += kotak(x, 148, 6, 152, 'var(--rak)');
    return h;
  };
  const pos = (i, x, y, w, h, isi) => `<g class="pos" data-tahap="${i}"><rect class="sorot" x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" fill-opacity="var(--sorot,.85)"/>${kotak(x, y, w, h, 'transparent')}${isi}</g>`;
  $('gudang').innerHTML = `<svg viewBox="0 0 1240 318" aria-hidden="true">
    <path d="M236 40L730 4 1090 40V52H236Z" fill="${T}"/>${kotak(246, 50, 834, 250, 'var(--ruang)')}
    ${pos(0, 246, 142, 144, 158, kotak(246, 176, 12, 124, 'var(--k1)') + papan(302, 154, 'k1', 'S1') + meja(290, 86) + orang(276, 300, 'var(--k1)'))}
    ${pos(1, 392, 142, 138, 158, meja(420, 92) + kotak(478, 238, 28, 20, T, 2) + kotak(489, 256, 6, 8, T) + orang(400, 300, '#26323d'))}
    ${pos(2, 534, 134, 224, 166, rak())}
    ${pos(3, 760, 142, 74, 158, `<path d="M764 210H770V288H820" fill="none" stroke="${T}" stroke-width="5"/>`+ kotak(768, 286, 52, 5, T) + '<circle cx="776" cy="295" r="5" fill="#26323d"/><circle cx="812" cy="295" r="5" fill="#26323d"/>')}
    ${pos(4, 836, 142, 162, 158, papan(850, 154, 'k2', 'S2') + meja(862, 96) + orang(976, 300, 'var(--k2)', -1))}
    ${pos(5, 846, 52, 152, 82, papan(856, 60, 'k4', 'S4') + `<circle cx="974" cy="84" r="13" fill="none" stroke="var(--k4)" stroke-width="5"/>` + kotak(971, 98, 5, 36, T) + kotak(905, 120, 62, 6, T, 2) + kotak(914, 126, 5, 8, T) + kotak(952, 126, 5, 8, T))}
    ${pos(6, 540, 52, 218, 76, papan(552, 60, 'k3', 'S3') + kotak(604, 62, 66, 42, T, 3) + kotak(609, 67, 56, 32, 'var(--kaca)') + `<path d="M614 94L627 82 639 88 659 72" fill="none" stroke="var(--k3)" stroke-width="4"/>` + kotak(678, 62, 66, 42, T, 3) + kotak(683, 67, 56, 32, 'var(--kaca)') + kotak(690, 82, 8, 15, 'var(--k3)') + kotak(703, 74, 8, 23, 'var(--k3)') + kotak(716, 87, 8, 10, 'var(--k3)') + kotak(596, 110, 156, 6, T, 2))}
    ${kotak(534, 126, 230, 8, T)}${kotak(840, 134, 240, 8, T)}
    <g>${kotak(76, 178, 160, 112, 'var(--k1)', 4)}${kotak(226, 186, 10, 98, '#26323d')}<path d="M8 290V244L28 208H72V290Z" fill="var(--k1)"/><path d="M22 240L36 216H62V240Z" fill="var(--kaca)"/>${kotak(4, 282, 232, 10, '#26323d', 3)}${roda(44)}${roda(158)}${roda(200)}</g>
    <g>${kotak(1022, 204, 122, 84, 'var(--k2)', 5)}${kotak(1022, 212, 62, 70, '#26323d')}<path d="M1140 288V204H1174Q1184 204 1190 214L1206 242 1224 250V288Z" fill="var(--k2)"/><path d="M1152 240V214H1174L1190 240Z" fill="var(--kaca)"/>${kotak(1016, 282, 212, 9, '#26323d', 3)}${roda(1066)}${roda(1186)}</g>
    ${kotak(0, 306, 1240, 12, T)}
    <g id="dus"><g transform="translate(-20 -30)">${dus(0, 0, 40, 30)}</g><path d="M-30-72H30Q35-72 35-67V-49Q35-44 30-44H7L0-35-7-44H-30Q-35-44-35-49V-67Q-35-72-30-72Z" fill="var(--k)"/><text id="dus-kode" y="-52.500" text-anchor="middle" fill="var(--kon)"></text></g>
  </svg>`;
  let kini = 0, jalan = -1;
  const kode = (t) => rangkuman.kode(t.s, t.hal);
  $('tahap').innerHTML = TAHAP.map((t, i) => `<li><button data-tahap="${i}" data-k="${t.s}"><span class="kode">${t.s.toUpperCase()}</span>${t.nama.replace('&', '&amp;')}</button></li>`).join('');
  const geser = () => {
    const t = TAHAP[kini], svg = $('gudang').firstElementChild, w = svg.getBoundingClientRect().width, tampak = $('gudang').clientWidth;
    svg.style.transform = `translateX(${-Math.min(Math.max(t.x / 1240 * w - tampak / 2, 0), Math.max(w - tampak, 0))}px)`;
  };
  const gambar = () => {
    const t = TAHAP[kini];
    $('gambar').src = `gambar/${t.s}-${t.hal}-${rangkuman.gelap() ? 'dark' : 'light'}.webp`;
  };
  const pilih = (i, gerak = true) => {
    kini = i;
    const t = TAHAP[i], s = SISTEM.find((x) => x.k === t.s), nama = s.hal.find((h) => h[0] === t.hal)[1];
    $('gudang').firstElementChild.dataset.k = t.s;
    $('dus').style.transform = `translate(${t.x}px,${t.y}px)`;
    $('dus-kode').textContent = kode(t);
    document.querySelectorAll('.pos').forEach((p) => p.classList.toggle('on', +p.dataset.tahap === i));
    document.querySelectorAll('#tahap button').forEach((b, n) => {
      b.classList.toggle('lewat', n < i);
      if (n === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    const b = $('tahap').children[i], kiri = b.offsetLeft - $('tahap').offsetLeft;
    $('tahap').scrollTo({ left: kiri - ($('tahap').clientWidth - b.offsetWidth) / 2, behavior: gerak ? 'smooth' : 'auto' });
    $('cerita').innerHTML = `<h2>${t.judul}</h2><p>${t.isi}</p>`;
    $('layar').dataset.buka = t.s;
    $('layar').dataset.hal = t.hal;
    $('layar-ket').innerHTML = `<span class="kode" data-k="${t.s}" style="padding:1px 7px">${kode(t)}</span>Buka ${nama.replace('&', '&amp;')}`;
    gambar();
    geser();
    if (gerak) { $('layar').classList.remove('ganti'); void $('layar').offsetWidth; $('layar').classList.add('ganti'); }
  };
  for (const id of ['tahap', 'gudang']) $(id).addEventListener('click', (e) => {
    const b = e.target.closest('[data-tahap]');
    if (b) pilih(+b.dataset.tahap);
  });
  $('tahap').addEventListener('keydown', (e) => {
    const n = kini + ({ ArrowRight: 1, ArrowLeft: -1 }[e.key] || 0);
    if (n === kini || !TAHAP[n]) return;
    e.preventDefault();
    pilih(n);
    $('tahap').children[n].firstElementChild.focus({ preventScroll: true });
  });
  addEventListener('ganti-tema', gambar);
  new ResizeObserver(geser).observe($('gudang'));
  $('dus').style.transform = 'translate(206px,276px)';
  pilih(0, false);
  const keUsulan = () => { $('usulan').scrollIntoView({ block: 'start' }); $('usulan').focus({ preventScroll: true }); };
  const tampil = (i) => {
    jalan = i;
    $('pemandu').hidden = i < 0;
    if (i < 0) return;
    const t = TAHAP[i], akhir = !t;
    $('pemandu').innerHTML = `<div class="no">${i + 1}<small> dari ${TAHAP.length + 1}</small></div>
      <div aria-live="polite"><h2>${akhir ? 'Yang diajukan ke tim IT' : t.judul}</h2><p>${akhir ? 'Halaman baru, halaman yang diubah, dan empat sambungan antar sistem.' : `<b>Coba:</b> ${t.coba}`}</p></div>
      <div class="tombol">${i ? `<button data-pentas="${i - 1}">Kembali</button>` : ''}${akhir ? '' : '<button data-pentas="-1">Akhiri</button>'}<button class="lanjut" data-pentas="${akhir ? -1 : i + 1}">${akhir ? 'Selesai' : 'Lanjut'}</button></div>`;
    if (akhir) { rangkuman.buka('beranda'); keUsulan(); }
    else { pilih(i, false); rangkuman.buka(t.s, t.hal); }
    $('pemandu').querySelector('.lanjut').focus({ preventScroll: true });
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pentas]');
    if (b) tampil(+b.dataset.pentas);
    if (e.target.closest('[data-ke]')) keUsulan();
  });
  addEventListener('keydown', (e) => {
    if (jalan < 0 || e.target.closest('input,select,textarea')) return;
    if (e.key === 'ArrowRight' && jalan < TAHAP.length) tampil(jalan + 1);
    if (e.key === 'ArrowLeft' && jalan > 0) tampil(jalan - 1);
    if (e.key === 'Escape') tampil(-1);
  });
}
