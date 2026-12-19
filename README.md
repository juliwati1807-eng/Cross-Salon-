# Cross Salon

Website salon kecantikan **Cross Salon** (Balige): potong rambut, perawatan, pewarnaan, nail art, dan facial. Pemesanan jadwal lewat WhatsApp.

## Halaman

| Halaman | File | Isi |
|---|---|---|
| Beranda | `index.html` | Profil singkat, layanan favorit, hasil kerja, jam buka |
| Tentang | `tentang.html` | Cerita salon, nilai, cara pesan |
| Katalog | `katalog.html` | 8 layanan, filter kategori, urut harga |
| Detail | `detail.html?id=...` | Rincian satu layanan (dibaca dari `data/layanan.js`) |
| Galeri | `galeri.html` | Foto hasil kerja dan suasana salon, filter, tampilan besar |
| Fitur | `fitur.html` | Kalkulator biaya, formulir pesan jadwal, status buka |
| Kontak | `kontak.html` | Formulir kontak lewat WhatsApp |

## Struktur folder

```
index.html, tentang.html, katalog.html, detail.html,
galeri.html, fitur.html, kontak.html
assets/
  css/style.css      satu stylesheet untuk semua halaman (termasuk mode gelap)
  js/script.js       interaksi semua halaman
  img/               foto WebP (versi besar dan thumbnail "-kecil") + favicon
data/
  layanan.js         data layanan: nama, harga, durasi, rincian
README.md
```

## Cara menjalankan

Tidak perlu instalasi. Buka `index.html` di browser, atau jalankan server lokal:

```
python -m http.server 8000
```

lalu buka http://localhost:8000.

## Mengubah data

- Harga, durasi, atau rincian layanan: edit `data/layanan.js`.
- Harga yang tampil di kartu katalog: edit kartu di `katalog.html` agar sama dengan `data/layanan.js`.
- Nomor WhatsApp dan jam buka: bagian atas `assets/js/script.js`.

## Foto

Foto diambil dari tangkapan layar unggahan media sosial Cross Salon, lalu dipangkas (bar aplikasi dan tepi hitam dibuang) dan dikonversi ke WebP (total sekitar 0,8 MB). Setiap foto punya versi besar untuk tampilan penuh dan versi `-kecil` untuk daftar galeri.

## Tentang proyek

Proyek ini dibuat sebagai tugas Ujian Akhir Semester (UAS) dan bahan praktik pembuatan website. Cross Salon di sini adalah contoh studi kasus, bukan situs resmi salon.

## Pemilik dan anggota Cross Salon

Data studi kasus yang dipakai dalam proyek ini:

| Peran | Nama |
|---|---|
| Pemilik | Tiur Simanjuntak |
| Anggota | Renata Manalu |
| Anggota | Cintia Simanjuntak |
| Anggota | Jupani |
| Anggota | Ika Aritonang |

## Anggota kelompok

| Nama | Username GitHub |
|---|---|
| Nisardo Simaremare | [juliwati1807-eng](https://github.com/juliwati1807-eng) |
| Putri Ch Sihombing | [cahya901](https://github.com/cahya901) |

## Menjalankan dengan database (XAMPP)

Data "Tim kami" di halaman kontak diambil dari database MySQL.

1. Start Apache dan MySQL di XAMPP.
2. Buka `http://localhost/phpmyadmin`, tab Import, pilih `cross_salon.sql`, lalu Import.
3. Letakkan folder proyek di `C:\xampp\htdocs\` dan buka `http://localhost/NAMA-FOLDER/kontak.html`.
4. Pengaturan koneksi ada di `koneksi.php` (bawaan XAMPP: user `root`, tanpa password).

Kalau dibuka tanpa server PHP, halaman tetap tampil memakai data bawaan di HTML.
