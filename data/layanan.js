// data/layanan.js - satu sumber data layanan Cross Salon.
// Dipakai halaman detail, kalkulator biaya, dan formulir pesan jadwal.
// Untuk mengubah harga, durasi, atau menambah layanan, cukup edit file ini
// (harga di kartu katalog.html juga perlu disamakan).

var LAYANAN = [
  {
    id: "potong", nama: "Potong rambut", kategori: "potong", harga: 50000, durasi: 45,
    ringkas: "Konsultasi gaya, keramas, potong, dan penataan akhir.",
    deskripsi: "Cocok untuk perawatan rutin tiap bulan. Kami mulai dengan berdiskusi soal gaya yang kamu mau, lalu potong dan tata sampai rapi.",
    termasuk: ["Konsultasi gaya", "Keramas", "Potong", "Penataan akhir"],
    cocok: "Siapa saja yang ingin rambut tetap rapi."
  },
  {
    id: "creambath", nama: "Creambath", kategori: "perawatan", harga: 80000, durasi: 60,
    ringkas: "Pijat kepala dan masker nutrisi.",
    deskripsi: "Perawatan santai dengan pijat kepala dan masker nutrisi untuk rambut dan kulit kepala.",
    termasuk: ["Pijat kepala", "Masker nutrisi", "Bilas dan keringkan"],
    cocok: "Rambut terasa kusam atau kulit kepala tegang."
  },
  {
    id: "pewarnaan", nama: "Pewarnaan", kategori: "warna", harga: 150000, durasi: 120,
    ringkas: "Warna merata, sesuai pilihanmu.",
    deskripsi: "Pewarnaan rambut dengan hasil merata. Kamu pilih warnanya, kami yang mengerjakannya dengan teliti.",
    termasuk: ["Konsultasi warna", "Pewarnaan merata", "Keramas dan penataan"],
    cocok: "Kamu ingin warna baru atau menutup uban."
  },
  {
    id: "hairspa", nama: "Hair spa", kategori: "perawatan", harga: 120000, durasi: 75,
    ringkas: "Perawatan untuk rambut kering dan rusak.",
    deskripsi: "Perawatan mendalam untuk rambut kering dan rusak supaya lebih lembut dan mudah diatur.",
    termasuk: ["Keramas", "Masker perawatan", "Bilas dan keringkan"],
    cocok: "Rambut kering, kasar, atau rusak karena panas dan pewarna."
  },
  {
    id: "smoothing", nama: "Smoothing", kategori: "perawatan", harga: 300000, durasi: 180,
    ringkas: "Rambut lebih lurus dan mudah diatur.",
    deskripsi: "Membuat rambut lebih lurus dan mudah diatur dalam jangka waktu lama.",
    termasuk: ["Konsultasi", "Proses smoothing", "Keramas dan penataan"],
    cocok: "Rambut mengembang atau sulit diatur."
  },
  {
    id: "nailart", nama: "Nail art", kategori: "nail", harga: 85000, durasi: 90,
    ringkas: "Nail art rapi untuk kuku pendek atau panjang, bebas motif.",
    deskripsi: "Nail art untuk kuku pendek maupun panjang. Kamu bebas memilih motif, kami kerjakan dengan rapi.",
    termasuk: ["Konsultasi motif", "Pengerjaan nail art", "Bebas pilih motif"],
    cocok: "Kamu ingin kuku tampil cantik dengan motif pilihanmu."
  },
  {
    id: "nailpromo", nama: "Nail art promo", kategori: "nail", harga: 50000, durasi: 60,
    ringkas: "Paket nail art hemat dengan harga promo.",
    deskripsi: "Paket nail art dengan harga promo untuk kamu yang ingin kuku cantik dengan biaya lebih hemat.",
    termasuk: ["Pengerjaan nail art", "Harga promo"],
    cocok: "Kamu ingin nail art dengan harga lebih hemat."
  },
  {
    id: "facial", nama: "Facial", kategori: "perawatan", harga: 40000, durasi: 60,
    ringkas: "Facial lengkap supaya wajah bersih, sehat, dan rileks.",
    deskripsi: "Facial lengkap dengan masker untuk membantu wajah terasa bersih, sehat, dan rileks.",
    termasuk: ["Pembersihan wajah", "Masker wajah", "Pijat wajah ringan"],
    cocok: "Wajah terasa kusam atau kamu ingin waktu santai merawat diri."
  }
];
