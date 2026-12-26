
const SISTEM = [
  {
    k: 's1', nama: 'Barang Datang', asal: 'Prototipe ERP Barang Datang NaturaNest', url: 'https://claude.ai/code/artifact/e1d37c4e-fb7c-43b0-aede-ad32aa7f6988',
    reset: 'Tombol Kembalikan data contoh di bagian atas halaman',
    coba: 'Menerima barang dari PO sampai lolos QC', mulai: 'buat',
    langkah: ['Masuk sebagai Admin Scan Gudang, lalu buka Buat Penerimaan.', 'Pilih PO, tekan Isi contoh, lalu Kunci hitungan.', 'Kalau ada selisih, pilih kode alasan. Tekan Kirim ke manager.', 'Ganti peran ke Manager (Pengesah dokumen), buka Pantau Barang Datang, lalu tekan Sahkan. PIN demo: 1234.', 'Buka penerimaan itu, tekan Isi hasil QC, dan isi jumlah yang rusak kalau ada.'],
    hasil: 'Status menjadi QC selesai. Kalau ada barang rusak, draf retur ke supplier dibuat.',
    hal: [
      ['pantau', 'Pantau Barang Datang', 'Melihat PO yang ditunggu, penerimaan yang menunggu PIN, QC, dan selisih dalam satu layar. Tekan Terima pada PO untuk mulai mencatat.'],
      ['riwayat', 'Riwayat Penerimaan', 'Melihat semua kedatangan. Saring menurut kurang, lebih, atau menunggu PIN, lalu unduh sebagai CSV.'],
      ['poriwayat', 'Riwayat per PO', 'Melihat satu PO dari termin pertama sampai terakhir, termasuk sisa yang belum datang.'],
      ['rekon', 'Rekonsiliasi PO', 'Membandingkan jumlah dipesan dengan yang diterima, dan menutup sisa PO dengan alasan.'],
      ['hp', 'HP Petugas', 'Mencoba tampilan HP untuk petugas: pilih PO, cek dan hitung, lalu kirim.'],
      ['peran', 'Jabatan dan Izin Penerimaan', 'Melihat siapa boleh melakukan apa. Hanya Gudang Admin yang bisa mengubah isinya.'],
      ['buat', 'Buat Penerimaan', 'Mencatat surat jalan, kendaraan, batch, kedaluwarsa, dan jumlah. Qty PO baru terlihat setelah hitungan dikunci.'],
      ['detail', 'Detail Penerimaan', 'Membuka satu penerimaan: barang, batch, selisih, pencatat, dan pengesahnya.'],
      ['qc', 'Quality Control', 'Mengisi jumlah barang rusak per batch setelah penerimaan disahkan.'],
      ['kode', 'Kode Alasan', 'Melihat kode alasan selisih PEN-01 sampai PEN-04 dan berapa kali dipakai.'],
      ['alur', 'Flowchart alur sistem', 'Melihat seluruh alur barang datang dalam satu gambar yang bisa diperbesar.'],
      ['peta', 'Peta halaman usulan', 'Membandingkan halaman yang baru dan diubah dengan ERP sekarang.']
    ]
  },
  {
    k: 's2', nama: 'Order', asal: 'Prototipe Modul Order ERP', url: 'https://claude.ai/code/artifact/c5bd962d-9cdb-4db6-9f75-9fde66346bd3',
    reset: 'Tombol Kembalikan data contoh di kanan atas, tekan dua kali',
    coba: 'Memproses order WA dari bayar sampai dikirim', mulai: 'ch_wa',
    langkah: ['Biarkan Masuk sebagai di Demo (semua akses) supaya semua tombol muncul.', 'Tekan + Order WA / CRM, pilih pembeli dan barang, lalu Simpan order.', 'Tekan tombol oranye di detail order untuk mengunggah bukti, lalu memvalidasi pembayaran.', 'Teruskan tombol oranye berikutnya: atur kirim, ambil, kemas, lalu scan out.', 'Buka Riwayat Order untuk melihat semua langkah yang tercatat.'],
    hasil: 'Status menjadi Dikirim, stok fisik berkurang, dan manifes dibuat otomatis. Kelengkapan dokumennya bisa dicek di halaman Dokumen.',
    hal: [
      ['ch_wa', 'WA / CRM', 'Order dari pelanggan CRM. Transfer menunggu Finance, COD langsung diproses.'],
      ['ch_reseller', 'Reseller', 'Order reseller dengan transfer atau potong deposit.'],
      ['ch_dropship', 'Dropship', 'Order dropship yang dicatat dulu, lalu ditagih saat jatuh tempo.'],
      ['ch_mitra', 'PO Mitra / Agen', 'PO yang melewati cek qty, pengaturan bayar oleh Finance, dan persetujuan Manajemen.'],
      ['ch_retail', 'Retail', 'Penjualan yang diambil di tempat atau dikirim. Keduanya keluar lewat scan out gudang.'],
      ['home', 'Semua Pesanan', 'Semua order dari semua kanal dalam satu daftar.'],
      ['riwayat', 'Riwayat Order', 'Posisi terakhir dan semua aktivitas order.'],
      ['new', 'Transaksi Baru', 'Satu formulir untuk membuat order di kanal mana pun.'],
      ['queue', 'Antrean Saya', 'Order yang menunggu tindakan peran yang dipilih.'],
      ['docs', 'Dokumen', 'Dokumen semua order dan kelengkapannya per order. Invoice dan proforma hanya bisa diunduh CS dan Finance.'],
      ['products', 'Produk', 'Harga dan stok yang dipakai di transaksi.'],
      ['impor', 'Impor Data ERP', 'Memasukkan data produk atau pembeli dari tabel atau CSV.'],
      ['buyers', 'Data Pembeli', 'Pembeli per klasifikasi beserta order dan catatannya.'],
      ['qty', 'Cek Qty PO Mitra', 'Admin 2 membandingkan qty PO dengan stok tersedia.'],
      ['kirim', 'Atur Kirim', 'Admin 1 mencetak label atau membuat surat jalan.'],
      ['ambil', 'Pengambilan', 'Picker mengambil barang sesuai picking list dari WMS.'],
      ['kemas', 'Pengemasan', 'Packer mengemas dan mencatat koli.'],
      ['scan', 'Scan', 'Packer melakukan scan out. Manifes dibuat otomatis dan stok fisik berkurang.'],
      ['pantau', 'Pantauan Leader', 'Leader melihat order yang masuk gudang dan manifes scan out, tanpa persetujuan.'],
      ['stock', 'Stok & Penerimaan', 'Stok tersedia, penerimaan barang, dan mutasi stok.', 21],
      ['tagihan', 'Tagihan & Jatuh Tempo', 'Piutang dropship, termin, dan konsinyasi mitra.', 22],
      ['bayar', 'Validasi Pembayaran', 'Finance mencocokkan pembayaran, lalu menerima atau menolaknya.', 23],
      ['review', 'Review PO Mitra', 'Finance mengatur cara bayar, termin, dan jatuh tempo, lalu menerbitkan proforma.', 24],
      ['mgr', 'Persetujuan PO Mitra', 'Manajemen menyetujui PO atau meminta revisi. Invoice terbit saat disetujui.', 25],
      ['report', 'Laporan', 'Rekap order per modul dan posisi order.', 26],
      ['alur', 'Flowchart Alur', 'Perjalanan order dari transaksi baru sampai lunas, dengan jumlah order di tiap tahap. Tekan kotak untuk membuka halamannya.', 27],
      ['peta', 'Peta Halaman', 'Susunan halaman usulan, akses tiap tim, dan padanannya di ERP sekarang.', 28]
    ]
  },
  {
    k: 's3', nama: 'Monitoring Gudang', asal: 'Monitoring barang gudang PUSAT', url: 'https://claude.ai/code/artifact/b71ab817-0f81-494f-bd15-0bc2b7b74514',
    reset: 'Tombol Kembalikan data awal di bagian atas untuk simulasi. Untuk daftar kode, tombol Kembalikan ke SOP di Pengaturan.',
    coba: 'Memilah retur yang belum punya kode', mulai: 'mov',
    langkah: ['Tekan Jeda supaya data simulasi berhenti bertambah.', 'Buka Pergerakan barang, lalu tekan tab Retur belum dipilah.', 'Tekan Buka pada satu baris, lalu pilih kode BM yang sesuai.', 'Kembali ke Ringkasan dan lihat jumlah retur yang masih perlu dipilah.'],
    hasil: 'Baris retur pindah ke kode yang dipilih, dan rekap per kode ikut berubah.',
    hal: [
      ['sum', 'Ringkasan', 'Empat angka utama, hal yang perlu ditindaklanjuti, dan diagram alur barang.'],
      ['mov', 'Pergerakan barang', 'Daftar barang keluar dan masuk per kode, bisa dicari dan diunduh sebagai CSV.'],
      ['brd', 'Per brand', 'Barang keluar, retur, dan stok fisik per brand.'],
      ['stk', 'Stok per produk', 'Stok awal, keluar, masuk, dan akhir tiap produk.'],
      ['doc', 'PO dan penyesuaian', 'PO yang belum selesai dan dokumen koreksi stok.'],
      ['set', 'Pengaturan', 'Daftar kode BK dan BM: persetujuan, pengaruh stok, dan dokumen wajib.'],
      ['alr', 'Alur sistem', 'Flowchart barang keluar dan masuk, dari gudang sampai tampil di halaman monitoring.'],
      ['map', 'Peta halaman', 'Susunan menu usulan, halaman yang belum ada di mockup, dan hak akses per halaman.']
    ]
  },
  {
    k: 's4', nama: 'Sampel & KOL', asal: 'Monitoring Sampel dan KOL Gudang', url: 'https://claude.ai/code/artifact/8b4b5dd6-08dc-49e1-b848-96dde765592a',
    reset: 'Tombol Kembalikan data contoh di menu',
    coba: 'Meminta tambah stok KOL sampai discan', mulai: 'req',
    langkah: ['Masuk sebagai Admin KOL 1, pilih produk dan jumlah, lalu ajukan.', 'Permintaan langsung masuk ke Leader Gudang. Leader Marketing hanya menerima info dan bisa menghapusnya.', 'Ganti ke Leader Gudang 1 dan tekan Setujui. Transfer dibuat otomatis.', 'Ganti ke Petugas Gudang 1, tekan Buka Scan WMS, pilih transfernya, lalu scan semua barang.', 'Lihat hasilnya di Stok Persediaan dan Transfer Stok.'],
    hasil: 'Stok kanal bertambah setelah semua unit discan, dan permintaan berstatus Selesai.',
    hal: [
      ['order', 'Order & Fulfillment', 'Admin input order tanpa nomor resi, lalu Tim Gudang picking dan packing.'],
      ['stock', 'Stok Persediaan', 'Stok fisik, dipesan, dan tersedia per kanal.'],
      ['req', 'Permintaan Stok', 'Meminta tambah stok dan persetujuan Leader Gudang. Leader Marketing menerima info dan bisa menghapus permintaan.'],
      ['transfer', 'Transfer Stok', 'Memindahkan stok dengan persetujuan, lalu menerima hasil scan dari WMS.'],
      ['out', 'Barang Keluar', 'Riwayat pengeluaran order dan transfer, terisi otomatis.'],
      ['master', 'Master Data & Role', 'Pengguna, role, dan hak akses.'],
      ['flow', 'Alur Sistem', 'Flowchart order, permintaan stok, dan transfer manual, dibaca per role dari kiri ke kanan.'],
      ['map', 'Peta Halaman', 'Susunan menu, isi tiap halaman, dan siapa yang memakainya.'],
      ['wms', 'Scan WMS', 'Tim Gudang scan out order dan scan transfer di sini. Stok berubah setelah discan.']
    ]
  }
];
const STATUS = {
  s1: { baru: 'pantau riwayat poriwayat rekon hp peran', ubah: 'buat detail kode', tetap: 'qc' },
  s2: { baru: 'ch_wa ch_reseller ch_dropship ch_mitra ch_retail riwayat queue docs impor qty pantau tagihan bayar review mgr', ubah: 'home new buyers stock report', tetap: 'products kirim ambil kemas scan' },
  s3: { baru: 'sum mov brd stk doc set', ubah: '', tetap: '' },
  s4: { baru: 'stock req transfer out', ubah: 'master', tetap: 'order wms' }
};
const TAHAP = [
  { s: 's1', hal: 'buat', x: 322, y: 262, nama: 'Hitung', judul: 'Petugas menghitung tanpa melihat qty PO',
    isi: 'Jumlah di PO baru terlihat setelah hitungan dikunci. Kalau ada selisih, petugas wajib memilih kode alasan.',
    coba: 'Pilih PO, tekan Isi contoh, lalu Kunci hitungan.' },
  { s: 's1', hal: 'pantau', x: 462, y: 262, nama: 'Sahkan', judul: 'Manager mengesahkan dengan PIN',
    isi: 'PO yang belum datang, QC, dan selisih hitungan ada di layar yang sama.',
    coba: 'Ganti peran ke Manager (Pengesah dokumen), lalu tekan Sahkan. PIN demo: 1234.' },
  { s: 's2', hal: 'ch_wa', x: 640, y: 218, nama: 'Order', judul: 'Order masuk dari lima kanal',
    isi: 'WA / CRM, reseller, dropship, PO mitra, dan retail. Semuanya keluar lewat scan out gudang.',
    coba: 'Tekan + Order WA / CRM, pilih pembeli dan barang, lalu Simpan order.' },
  { s: 's2', hal: 'bayar', x: 790, y: 274, nama: 'Bayar', judul: 'Finance mengecek pembayaran transfer dulu',
    isi: 'Gudang memproses order transfer setelah buktinya diterima. Order COD langsung diproses.',
    coba: 'Tekan Terima bukti pada satu order dan lihat statusnya berubah.' },
  { s: 's2', hal: 'scan', x: 902, y: 262, nama: 'Scan out', judul: 'Stok berkurang saat paket discan out',
    isi: 'Manifes dibuat otomatis. Leader bisa melihat paket yang keluar tanpa perlu menyetujui.',
    coba: 'Tekan Scan out paket, lalu buka Pantauan Leader untuk melihat manifesnya.' },
  { s: 's4', hal: 'wms', x: 936, y: 122, nama: 'Sampel & KOL', judul: 'Order sampel dan KOL juga discan out',
    isi: 'Admin tidak perlu mengisi nomor resi. Stok sampel, KOL, affiliate, dan gift dicatat terpisah.',
    coba: 'Masuk sebagai Petugas Gudang 1, lalu tekan Simulasi scan out.' },
  { s: 's3', hal: 'sum', x: 1050, y: 262, nama: 'Pantau', judul: 'Barang keluar dan masuk punya kode BK dan BM',
    isi: 'Retur yang belum dipilah dan stok akhir gudang PUSAT juga terlihat di sini.',
    coba: 'Buka Pergerakan barang, lalu pilih kode untuk satu retur yang belum dipilah.' }
];
const SAMBUNGAN = {
  s1: 'Barang lolos QC menambah stok. Yang rusak masuk ke draf retur supplier.',
  s2: 'Order memesan stok, lalu scan out menguranginya. Retur menambahnya lagi.',
  s4: 'Permintaan yang disetujui Leader Gudang memindahkan stok ke sampel atau KOL setelah discan.',
  s3: 'Setiap barang masuk dan keluar dari S1, S2, dan S4 tampil dengan kode BM atau BK.'
};
