# Rumah Cerita

Kumpulan **150 dongeng dan cerpen** ramah anak dan pembaca, bisa dibuka langsung secara **offline** tanpa internet dan tanpa iklan.

## Cara membuka
Klik dua kali `index.html`, atau buka dengan Live Server / browser apa saja. File `css/style.css` sudah dikompilasi dari Tailwind CSS sehingga langsung tampil rapi meski tanpa koneksi internet.

## Fitur Ramah Pembaca
- **Tiga Tema Baca**: Mode **Siang** (kertas hangat), **Senja** (sepia lembut), dan **Malam** (lampu tidur gelap yang nyaman di mata).
- **Pengaturan Huruf**: Ukuran huruf bisa diatur (`15px`–`28px`) dan jenis huruf bisa diganti antara **Buku** (serif klasik) dan **Bulat** (sans-serif ramah anak).
- **Penunjuk Baris Baca**: Sorot paragraf yang sedang dibaca dengan klik atau tombol panah atas/bawah agar anak tidak kehilangan baris.
- **Pencarian, Genre, & Cerita Acak**: Cari judul atau kata kunci, saring per genre (`Dongeng`, `Fantasi`, `Fabel`, `Cerita Kocak`, `Cerpen`, `Petualangan`, `Misteri`, `Alam & Sains`, `Pengantar Tidur`), simpan pembatas buku, tandai sudah dibaca, atau pilih cerita acak.
- **Pojok Obrolan**: Pertanyaan ringan di akhir setiap cerita untuk memicu obrolan hangat antara anak dan orang tua.

## Struktur
- `index.html` : kerangka halaman dengan kelas Tailwind CSS
- `src/input.css` : sumber Tailwind CSS v4, token tema baca, dan animasi halus
- `css/style.css` : hasil kompilasi Tailwind CSS (siap pakai offline)
- `js/stories.js` : koleksi 150 cerita asli
- `js/app.js` : logika perpustakaan, pembaca, penyimpanan lokal (`localStorage`), dan pintasan papan ketik

## Mengubah tampilan (Tailwind CSS)
Jika mengedit kelas Tailwind di `index.html`, `js/app.js`, atau `src/input.css`, jalankan:

```bash
npm run build:css
```

## Menambah cerita
Di `js/stories.js`, tambahkan blok baru sebelum tanda `];`:

```js
{
  t: "Judul Cerita",
  k: "Dongeng",
  m: 3,
  q: "Pertanyaan obrolan opsional setelah membaca",
  p: ["Paragraf 1", "Paragraf 2"]
},
```

Kategori baru akan muncul otomatis sebagai tombol filter.
