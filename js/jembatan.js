
(() => {
  const kode = document.documentElement.dataset.sistem;
  const diKerangka = window.parent !== window;
  const kirim = (pesan) => { if (diKerangka) window.parent.postMessage({ rangkuman: kode, ...pesan }, '*'); };
  const tunggu = new Map();
  let nomor = 0;
  const minta = (jenis, isi) => new Promise((ok, gagal) => {
    const id = ++nomor;
    tunggu.set(id, { ok, gagal });
    kirim({ jenis, id, ...isi });
  });
  window.jembatan = {
    use: async (nama) => {
      if (!diKerangka || nama !== 'downloads' || !(await minta('cek-unduh'))) return null;
      return { save: ({ filename, data }) => minta('unduh', { filename, data }) };
    }
  };
  const tekan = (nama, nilai) => {
    const b = document.createElement('button');
    b.hidden = true;
    b.dataset[nama] = nilai;
    document.body.append(b);
    b.click();
    b.remove();
  };
  const aktif = (sel) => document.querySelector(sel);
  const ATUR = {
    s1: {
      buka: (id) => tekan('go', id),
      kini: () => (/Quality Control/.test(aktif('#crumb')?.textContent) ? 'qc' : aktif('.nitem.on')?.dataset.go),
      tema: (t) => { if (document.documentElement.dataset.theme !== t) aktif('[data-act=theme]')?.click(); }
    },
    s2: {
      buka: (id) => { aktif('dialog[open]')?.close(); tekan('tab', id); },
      kini: () => aktif('#nav [aria-current]')?.dataset.tab,
      tema: (t) => { if (document.documentElement.dataset.theme !== t) aktif('#theme')?.click(); }
    },
    s3: {
      buka: (id) => { aktif('dialog[open]')?.close(); const t = aktif('#t-' + id); t?.click(); t?.scrollIntoView({ block: 'nearest', inline: 'center' }); },
      kini: () => aktif('.tabs [aria-selected=true]')?.dataset.tab
    },
    s4: {
      buka: (id) => aktif(`.menu use[href="#i-${id}"]`)?.closest('button').click(),
      kini: () => aktif('.menu [aria-current=page] use')?.getAttribute('href').slice(3)
    }
  }[kode];
  const pasangTema = ATUR.tema || ((t) => { document.documentElement.dataset.theme = t; });
  let mau;
  const temaBerubah = () => {
    const t = document.documentElement.dataset.theme;
    if (mau && t !== mau) pasangTema(mau);
  };
  let lama = '';
  const lapor = () => {
    const id = ATUR.kini();
    if (id && id !== lama) { lama = id; kirim({ jenis: 'halaman', id }); }
  };
  window.addEventListener('message', (e) => {
    if (e.source !== window.parent || !e.data || !e.data.kerangka) return;
    const p = e.data;
    if (p.jenis === 'buka') { ATUR.buka(p.id); lama = ATUR.kini() || p.id; kirim({ jenis: 'halaman', id: lama, jawaban: true }); }
    if (p.jenis === 'tema') { mau = p.tema; pasangTema(mau); }
    if (p.jenis === 'jawab') {
      const t = tunggu.get(p.id);
      tunggu.delete(p.id);
      if (t) p.gagal ? t.gagal(Object.assign(new Error(p.gagal), { code: p.gagal })) : t.ok(p.hasil);
    }
  });
  addEventListener('DOMContentLoaded', () => {
    let jadwal = 0;
    new MutationObserver(() => { cancelAnimationFrame(jadwal); jadwal = requestAnimationFrame(lapor); })
      .observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-selected', 'aria-current', 'class'] });
    new MutationObserver(temaBerubah)
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    kirim({ jenis: 'siap' });
    lapor();
  });
})();
