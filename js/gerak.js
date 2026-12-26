
{
  const TOMBOL = {
    s1: '.btn.pri', s2: 'button.p', s3: '.sync .btn, [data-get], [data-more], [data-msave], [data-edit=""]', s4: 'button.go',
    luar: '.aksi button, .utama, #pemandu button, #p-panduan'
  };
  const KARTU = {
    s1: '.card, .tile, .pl', s2: '.card, .kpi, .pg', s3: '.kpi, .panel, .nd', s4: '.form, .scan, .stats > *',
    luar: '.blok, .stok, details, .layar'
  };
  const MUNCUL = {
    s1: 'tbody tr, .card, .pl', s2: 'tbody tr, .card, .pg', s3: 'tbody tr, .panel, .nd', s4: 'tbody tr, .list, .chart',
    luar: '.blok, .baris, .grup li, details'
  };
  const k = document.documentElement.dataset.sistem || 'luar';
  const tenang = matchMedia('(prefers-reduced-motion:reduce)');
  const gaya = document.createElement('style');
  gaya.textContent = `
    [data-magnet]{transition:translate .16s ease-out!important;position:relative;z-index:1}
    [data-magnet=lepas]{transition:translate .45s cubic-bezier(.2,1.7,.4,1)!important}
    [data-cahaya]{background-image:radial-gradient(260px circle at var(--cx) var(--cy),var(--cahaya,color-mix(in srgb,var(--acc,var(--ac,var(--k,#1238d6))) 17%,transparent)),transparent)!important}
    .blok[data-cahaya],.scan[data-cahaya]{--cahaya:#ffffff29}
    thead th{z-index:2}
    .layar[data-cahaya]{--cahaya:#ffd84a66}
    @media(prefers-reduced-motion:reduce){[data-magnet]{translate:none!important}}`;
  document.head.append(gaya);
  const JANGKAU = 26, TARIK = 9;
  let magnet = null, kartu = null, titik = null, jadwal = 0;
  const lepas = () => {
    if (!magnet) return;
    const m = magnet;
    magnet = null;
    m.dataset.magnet = 'lepas';
    m.style.translate = '';
    setTimeout(() => { if (m !== magnet) delete m.dataset.magnet; }, 460);
  };
  const padam = () => { if (kartu) delete kartu.dataset.cahaya; kartu = null; };
  const batas = (n) => Math.max(-TARIK, Math.min(TARIK, n));
  const jarak = (r, x, y) => Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
  const ikuti = () => {
    jadwal = 0;
    if (!titik) return;
    const { x, y, di } = titik;
    const kena = di.closest?.(KARTU[k]);
    if (kena !== kartu) padam();
    if (kena) {
      const r = kena.getBoundingClientRect();
      kartu = kena;
      kena.style.setProperty('--cx', x - r.left - kena.clientLeft + 'px');
      kena.style.setProperty('--cy', y - r.top - kena.clientTop + 'px');
      kena.dataset.cahaya = '';
    }
    if (tenang.matches) return lepas();
    let dekat = null, terdekat = JANGKAU;
    for (const b of document.querySelectorAll(TOMBOL[k])) {
      if (b.disabled) continue;
      const r = b.getBoundingClientRect(), j = r.width ? jarak(r, x, y) : Infinity;
      if (j < terdekat) { terdekat = j; dekat = [b, r]; }
    }
    if (dekat?.[0] !== magnet) lepas();
    if (!dekat) return;
    const [b, r] = dekat, g = getComputedStyle(b).translate.split(' ').map((n) => parseFloat(n) || 0);
    magnet = b;
    b.dataset.magnet = 'tarik';
    b.style.translate = `${batas((x - r.left - r.width / 2 + g[0]) * .22)}px ${batas((y - r.top - r.height / 2 + (g[1] || 0)) * .3)}px`;
  };
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    titik = { x: e.clientX, y: e.clientY, di: e.target };
    jadwal ||= requestAnimationFrame(ikuti);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { titik = null; lepas(); padam(); });
  let gulir = 0, urut = 0;
  addEventListener('scroll', () => { gulir = performance.now(); }, { capture: true, passive: true });
  const kenal = new WeakSet();
  const mata = new IntersectionObserver((daftar) => {
    urut = 0;
    for (const m of daftar) {
      if (!m.isIntersecting) continue;
      mata.unobserve(m.target);
      if (tenang.matches || performance.now() - gulir > 250 || m.boundingClientRect.top < innerHeight * .45) continue;
      if (!m.target.isConnected || m.target.parentElement.closest('[data-muncul]')) continue;
      const t = m.target;
      t.dataset.muncul = '';
      t.animate([{ opacity: 0, translate: '0 26px' }, { opacity: 1, translate: '0 0' }],
        { duration: 420, delay: Math.min(urut++ * 45, 270), easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' })
        .finished.catch(() => {}).then(() => { delete t.dataset.muncul; });
    }
  });
  const amati = () => {
    for (const e of document.querySelectorAll(MUNCUL[k])) if (!kenal.has(e)) { kenal.add(e); mata.observe(e); }
  };
  let tunda = 0;
  const mulai = () => {
    amati();
    new MutationObserver(() => { tunda ||= requestAnimationFrame(() => { tunda = 0; amati(); }); }).observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', mulai); else mulai();
}
