<?php
// Koneksi ke MySQL. Default di bawah adalah pengaturan bawaan XAMPP.
// Kalau MySQL-mu memakai password, ubah $pass di sini.
$host = "localhost";
$user = "root";
$pass = "";
$db   = "cross_salon";

mysqli_report(MYSQLI_REPORT_OFF);
$koneksi = new mysqli($host, $user, $pass, $db);

if ($koneksi->connect_errno) {
    http_response_code(500);
    header("Content-Type: application/json; charset=utf-8");
    echo json_encode(["error" => "Koneksi database gagal"]);
    exit;
}
$koneksi->set_charset("utf8mb4");
