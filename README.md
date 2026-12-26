# Fitur Modul 01 ERP

Mockup rangkuman empat sistem gudang dalam satu halaman. Datanya hanya simulasi di browser dan belum tersambung ke ERP.

| Kode | Sistem | Berkas |
| --- | --- | --- |
| S1 | Barang Datang | `sistem/s1.html` |
| S2 | Order | `sistem/s2.html` |
| S3 | Monitoring Gudang | `sistem/s3.html` |
| S4 | Sampel & KOL | `sistem/s4.html` |

## Cara membuka

Jalankan server lokal di folder ini, lalu buka <http://localhost:8000>:

```
python3 -m http.server 8000
```

Tombol unduh (CSV dan PDF) hanya berfungsi saat mockup dibuka sebagai artifact di claude.ai.

## Isi folder

- `index.html`: kerangka, halaman awal, dan panduan
- `js/isi.js`: daftar sistem, halaman, kode halaman, dan teks panduan
- `js/kerangka.js`: tab sistem, pilihan halaman, dan tema
- `js/pentas.js`: gambar gudang di Beranda dan mode presentasi
- `js/gerak.js`: efek tombol, kartu, dan gulir
- `js/jembatan.js`: penghubung kerangka dengan tiap sistem
- `css/tema.css`: penyesuaian tampilan tiap sistem
- `gambar/`: gambar pratinjau halaman, terang dan gelap
