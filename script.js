// script.js – interaksi untuk halaman "Profil Mahasiswa"
// Pasang di HTML sebelum </body>:  <script src="script.js" defer></script>

document.addEventListener("DOMContentLoaded", function () {
  salamSesuaiWaktu();
  tandaiMenuAktif();
  buatTombolModeGelap();
});

// 1. Salam otomatis sesuai jam (ditaruh di bawah judul "Selamat Datang")
function salamSesuaiWaktu() {
  var jam = new Date().getHours();
  var salam;

  if (jam < 11) {
    salam = "Selamat pagi";
  } else if (jam < 15) {
    salam = "Selamat siang";
  } else if (jam < 18) {
    salam = "Selamat sore";
  } else {
    salam = "Selamat malam";
  }

  var beranda = document.querySelector("#beranda");
  var p = document.createElement("p");
  p.textContent = salam + "! Terima kasih sudah berkunjung.";
  p.className = "penting"; // memakai class .penting dari CSS
  beranda.appendChild(p);
}

// 2. Menu navigasi ikut menyala sesuai bagian yang sedang dilihat
function tandaiMenuAktif() {
  var bagian = document.querySelectorAll("main section");
  var tautan = document.querySelectorAll("nav a");

  var pengamat = new IntersectionObserver(
    function (daftar) {
      daftar.forEach(function (item) {
        if (item.isIntersecting) {
          tautan.forEach(function (a) {
            var cocok = a.getAttribute("href") === "#" + item.target.id;
            a.classList.toggle("aktif", cocok);
          });
        }
      });
    },
    { threshold: 0.5 }
  );

  bagian.forEach(function (s) {
    pengamat.observe(s);
  });
}

// 3. Tombol mode gelap / terang (pilihan disimpan di localStorage)
function buatTombolModeGelap() {
  var tombol = document.createElement("button");
  tombol.type = "button";
  document.querySelector("nav").appendChild(tombol);

  function terapkan(gelap) {
    document.body.classList.toggle("gelap", gelap);
    tombol.textContent = gelap ? "☀ Mode Terang" : "🌙 Mode Gelap";
  }

  terapkan(localStorage.getItem("tema") === "gelap");

  tombol.addEventListener("click", function () {
    var gelap = !document.body.classList.contains("gelap");
    terapkan(gelap);
    localStorage.setItem("tema", gelap ? "gelap" : "terang");
  });
}
