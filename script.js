// script.js - interaksi untuk situs Cross Salon (dipakai semua halaman)
// Dipasang di setiap HTML sebelum </body>:  <script src="script.js" defer></script>
// Tiap fungsi mengecek elemennya dulu, jadi aman dijalankan di halaman mana pun.

var NOMOR_WA = "6281200000000";

// Data layanan: satu sumber untuk detail, kalkulator, dan formulir pesan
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

// Jam buka (0 = Minggu). Nilai: [jam buka, jam tutup]
var JAM_BUKA = { 0: [10, 16], 1: [9, 20], 2: [9, 20], 3: [9, 20], 4: [9, 20], 5: [9, 20], 6: [9, 20] };
var NAMA_HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

document.addEventListener("DOMContentLoaded", function () {
  buatTombolModeGelap();
  tandaiMenuAktif();
  salamSesuaiWaktu();
  tampilkanStatusBuka();
  pasangFilterKatalog();
  pasangFilterGaleri();
  pasangLightbox();
  isiDetail();
  pasangKalkulator();
  pasangFormBooking();
  pasangFormKontak();
});

// ---------- Fungsi bantu ----------
function rupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

function jam(angka) {
  return (angka < 10 ? "0" : "") + angka + ".00";
}

function durasiTeks(menit) {
  var j = Math.floor(menit / 60);
  var m = menit % 60;
  if (j === 0) return m + " menit";
  return j + " jam" + (m ? " " + m + " menit" : "");
}

function cariLayanan(id) {
  for (var i = 0; i < LAYANAN.length; i++) {
    if (LAYANAN[i].id === id) return LAYANAN[i];
  }
  return null;
}

function bukaWhatsApp(teks) {
  window.open("https://wa.me/" + NOMOR_WA + "?text=" + encodeURIComponent(teks), "_blank", "noopener");
}

// Waktu sekarang di zona WIB, apa pun zona perangkat pengunjung
function sekarangWIB() {
  return new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" }));
}

// ---------- 1. Mode gelap / terang (disimpan di localStorage) ----------
function buatTombolModeGelap() {
  var menu = document.querySelector("nav .menu");
  if (!menu) return;

  var li = document.createElement("li");
  var tombol = document.createElement("button");
  tombol.type = "button";
  tombol.className = "tombol-tema";
  li.appendChild(tombol);
  menu.appendChild(li);

  function terapkan(gelap) {
    document.body.classList.toggle("gelap", gelap);
    tombol.textContent = gelap ? "\u2600 Terang" : "\uD83C\uDF19 Gelap";
    tombol.setAttribute("aria-label", gelap ? "Ganti ke mode terang" : "Ganti ke mode gelap");
  }

  var tersimpan = null;
  try { tersimpan = localStorage.getItem("tema"); } catch (e) {}
  terapkan(tersimpan === "gelap");

  tombol.addEventListener("click", function () {
    var gelap = !document.body.classList.contains("gelap");
    terapkan(gelap);
    try { localStorage.setItem("tema", gelap ? "gelap" : "terang"); } catch (e) {}
  });
}

// ---------- 2. Menu menyala sesuai halaman yang dibuka ----------
function tandaiMenuAktif() {
  var halaman = location.pathname.split("/").pop() || "index.html";
  if (halaman === "detail.html") halaman = "katalog.html"; // detail dibuka dari katalog

  var tautan = document.querySelectorAll("nav a");
  tautan.forEach(function (a) {
    var cocok = a.getAttribute("href") === halaman;
    a.classList.toggle("aktif", cocok);
    if (cocok) a.setAttribute("aria-current", "page");
  });
}

// ---------- 3. Salam sesuai jam (beranda) ----------
function salamSesuaiWaktu() {
  var tempat = document.querySelector("#salam");
  if (!tempat) return;

  var j = sekarangWIB().getHours();
  var salam;
  if (j < 11) {
    salam = "Selamat pagi";
  } else if (j < 15) {
    salam = "Selamat siang";
  } else if (j < 18) {
    salam = "Selamat sore";
  } else {
    salam = "Selamat malam";
  }
  tempat.textContent = salam + "! Terima kasih sudah berkunjung.";
}

// ---------- 4. Status buka / tutup ----------
function tampilkanStatusBuka() {
  var tempat = document.querySelectorAll(".status-buka");
  if (tempat.length === 0) return;

  var sekarang = sekarangWIB();
  var hari = sekarang.getDay();
  var menit = sekarang.getHours() * 60 + sekarang.getMinutes();
  var buka = JAM_BUKA[hari][0] * 60;
  var tutup = JAM_BUKA[hari][1] * 60;

  var teks, kelas;
  if (menit >= buka && menit < tutup) {
    teks = "Buka sekarang, tutup pukul " + jam(JAM_BUKA[hari][1]);
    kelas = "buka";
  } else {
    var hariBerikut = hari;
    if (menit >= tutup) hariBerikut = (hari + 1) % 7;
    var kapan = hariBerikut === hari ? "hari ini" : (hariBerikut === (hari + 1) % 7 ? "besok" : NAMA_HARI[hariBerikut]);
    teks = "Tutup, buka lagi " + kapan + " pukul " + jam(JAM_BUKA[hariBerikut][0]);
    kelas = "tutup";
  }

  tempat.forEach(function (el) {
    el.textContent = teks;
    el.classList.add("status", kelas);
  });
}

// ---------- 5. Katalog: filter kategori + urutkan harga ----------
function pasangFilterKatalog() {
  var daftar = document.querySelector("#daftar-katalog");
  if (!daftar) return;

  var tombol = document.querySelectorAll("[data-filter]");
  var urut = document.querySelector("#urut");
  var kosong = document.querySelector("#kosong");
  var aktif = "semua";

  function perbarui() {
    var kartu = Array.prototype.slice.call(daftar.querySelectorAll("[data-kategori]"));

    if (urut && urut.value !== "asli") {
      kartu.sort(function (a, b) {
        var selisih = Number(a.dataset.harga) - Number(b.dataset.harga);
        return urut.value === "murah" ? selisih : -selisih;
      });
    } else {
      kartu.sort(function (a, b) { return Number(a.dataset.urutan) - Number(b.dataset.urutan); });
    }

    var terlihat = 0;
    kartu.forEach(function (k) {
      daftar.appendChild(k);
      var tampil = aktif === "semua" || k.dataset.kategori === aktif;
      k.hidden = !tampil;
      if (tampil) terlihat++;
    });
    if (kosong) kosong.hidden = terlihat !== 0;
  }

  tombol.forEach(function (t) {
    t.addEventListener("click", function () {
      aktif = t.dataset.filter;
      tombol.forEach(function (x) { x.setAttribute("aria-pressed", x === t ? "true" : "false"); });
      perbarui();
    });
  });
  if (urut) urut.addEventListener("change", perbarui);
}

// ---------- 6. Galeri: filter kategori ----------
function pasangFilterGaleri() {
  var galeri = document.querySelector("#galeri-foto");
  if (!galeri) return;

  var tombol = document.querySelectorAll("[data-filter-galeri]");
  var foto = galeri.querySelectorAll("[data-kategori]");

  tombol.forEach(function (t) {
    t.addEventListener("click", function () {
      var pilih = t.dataset.filterGaleri;
      tombol.forEach(function (x) { x.setAttribute("aria-pressed", x === t ? "true" : "false"); });
      foto.forEach(function (f) {
        f.hidden = !(pilih === "semua" || f.dataset.kategori === pilih);
      });
    });
  });
}

// ---------- 7. Galeri: tampilan besar (dialog) ----------
function pasangLightbox() {
  var dialog = document.querySelector("#lightbox");
  var galeri = document.querySelector("#galeri-foto");
  if (!dialog || !galeri) return;

  var gambar = dialog.querySelector("#lightbox-gambar");
  var teks = dialog.querySelector("#lightbox-teks");

  galeri.querySelectorAll(".foto").forEach(function (f) {
    f.addEventListener("click", function () {
      var kecil = f.querySelector("img");
      gambar.src = f.dataset.besar;
      gambar.alt = kecil.alt;
      teks.textContent = f.querySelector(".keterangan").textContent;
      dialog.showModal();
    });
  });

  dialog.querySelector("#tutup-lightbox").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
}

// ---------- 8. Detail layanan (dibaca dari ?id=... di alamat) ----------
function isiDetail() {
  var wadah = document.querySelector("#detail-isi");
  if (!wadah) return;

  var id = new URLSearchParams(location.search).get("id");
  var l = cariLayanan(id);
  var tidakAda = document.querySelector("#detail-tidak-ada");

  if (!l) {
    wadah.hidden = true;
    if (tidakAda) tidakAda.hidden = false;
    document.title = "Layanan tidak ditemukan - Cross Salon";
    return;
  }

  document.title = l.nama + " - Cross Salon";
  document.querySelector("#d-nama").textContent = l.nama;
  document.querySelector("#d-remah").textContent = l.nama;
  document.querySelector("#d-deskripsi").textContent = l.deskripsi;
  document.querySelector("#d-harga").textContent = rupiah(l.harga);
  document.querySelector("#d-durasi").textContent = "Estimasi " + durasiTeks(l.durasi);
  document.querySelector("#d-cocok").textContent = l.cocok;

  var ul = document.querySelector("#d-termasuk");
  l.termasuk.forEach(function (t) {
    var li = document.createElement("li");
    li.textContent = t;
    ul.appendChild(li);
  });

  var wa = document.querySelector("#d-wa");
  wa.href = "https://wa.me/" + NOMOR_WA + "?text=" +
    encodeURIComponent("Halo Cross Salon, saya mau pesan " + l.nama + " (" + rupiah(l.harga) + "). Ada jadwal kosong?");

  var lain = document.querySelector("#d-lain");
  LAYANAN.forEach(function (x) {
    if (x.id === l.id) return;
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = "detail.html?id=" + x.id;
    a.textContent = x.nama + " (" + rupiah(x.harga) + ")";
    li.appendChild(a);
    lain.appendChild(li);
  });
}

// ---------- 9. Fitur: kalkulator biaya ----------
function pasangKalkulator() {
  var kotak = document.querySelector("#pilihan-layanan");
  if (!kotak) return;

  var total = document.querySelector("#total");
  var totalDurasi = document.querySelector("#total-durasi");
  var daftarPilih = document.querySelector("#daftar-pilih");
  var pesan = document.querySelector("#pesan-paket");

  LAYANAN.forEach(function (l) {
    var label = document.createElement("label");
    var cek = document.createElement("input");
    cek.type = "checkbox";
    cek.value = l.id;
    var nama = document.createElement("span");
    nama.textContent = l.nama;
    var nilai = document.createElement("span");
    nilai.className = "nilai";
    nilai.textContent = rupiah(l.harga);
    label.appendChild(cek);
    label.appendChild(nama);
    label.appendChild(nilai);
    kotak.appendChild(label);
    cek.addEventListener("change", hitung);
  });

  function hitung() {
    var dipilih = [];
    kotak.querySelectorAll("input:checked").forEach(function (c) {
      dipilih.push(cariLayanan(c.value));
    });

    var jumlah = 0;
    var menit = 0;
    dipilih.forEach(function (l) { jumlah += l.harga; menit += l.durasi; });

    total.textContent = rupiah(jumlah);
    totalDurasi.textContent = dipilih.length ? "Estimasi total " + durasiTeks(menit) : "Belum ada layanan dipilih";
    daftarPilih.textContent = dipilih.map(function (l) { return l.nama; }).join(", ");

    if (dipilih.length === 0) {
      pesan.setAttribute("aria-disabled", "true");
      pesan.removeAttribute("href");
      pesan.classList.add("garis");
    } else {
      pesan.removeAttribute("aria-disabled");
      pesan.classList.remove("garis");
      pesan.href = "https://wa.me/" + NOMOR_WA + "?text=" + encodeURIComponent(
        "Halo Cross Salon, saya mau pesan: " + daftarPilih.textContent + " (total " + rupiah(jumlah) + "). Ada jadwal kosong?"
      );
    }
  }
  hitung();
}

// ---------- 10. Fitur: formulir pesan jadwal ----------
function pasangFormBooking() {
  var form = document.querySelector("#form-booking");
  if (!form) return;

  var pilih = form.elements["layanan"];
  LAYANAN.forEach(function (l) {
    var o = document.createElement("option");
    o.value = l.id;
    o.textContent = l.nama + " - " + rupiah(l.harga);
    pilih.appendChild(o);
  });

  var tanggal = form.elements["tanggal"];
  var s = sekarangWIB();
  var hariIni = s.getFullYear() + "-" + ("0" + (s.getMonth() + 1)).slice(-2) + "-" + ("0" + s.getDate()).slice(-2);
  tanggal.min = hariIni;

  var galat = document.querySelector("#galat-booking");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    galat.textContent = "";

    var nama = form.elements["nama"].value.trim();
    var l = cariLayanan(pilih.value);
    var jamPilih = form.elements["jam"].value;
    var catatan = form.elements["catatan"].value.trim();

    if (!nama || !l || !tanggal.value || !jamPilih) {
      galat.textContent = "Lengkapi nama, layanan, tanggal, dan jam dulu.";
      return;
    }

    // Cek jam buka pada hari yang dipilih (T12:00 menghindari geser tanggal karena zona waktu)
    var hari = new Date(tanggal.value + "T12:00:00").getDay();
    var menit = Number(jamPilih.split(":")[0]) * 60 + Number(jamPilih.split(":")[1]);
    var buka = JAM_BUKA[hari][0] * 60;
    var tutup = JAM_BUKA[hari][1] * 60;
    if (menit < buka || menit + l.durasi > tutup) {
      galat.textContent = NAMA_HARI[hari] + " kami buka " + jam(JAM_BUKA[hari][0]) + " sampai " + jam(JAM_BUKA[hari][1]) +
        ". Layanan ini butuh sekitar " + durasiTeks(l.durasi) + ", pilih jam yang cukup.";
      return;
    }

    var teks = "Halo Cross Salon, saya " + nama + " mau pesan " + l.nama + " pada " +
      NAMA_HARI[hari] + ", " + tanggal.value + " pukul " + jamPilih + "." + (catatan ? " Catatan: " + catatan : "");
    bukaWhatsApp(teks);
  });
}

// ---------- 11. Kontak: kirim pesan lewat WhatsApp ----------
function pasangFormKontak() {
  var form = document.querySelector("#form-kontak");
  if (!form) return;

  var galat = document.querySelector("#galat-kontak");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nama = form.elements["nama"].value.trim();
    var pesan = form.elements["pesan"].value.trim();

    if (!nama || !pesan) {
      galat.textContent = "Isi nama dan pesan dulu.";
      return;
    }
    galat.textContent = "";
    bukaWhatsApp("Halo Cross Salon, saya " + nama + ". " + pesan);
  });
}
