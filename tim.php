<?php
// Mengirim data tim dari tabel `tim` dalam format JSON.
require __DIR__ . "/koneksi.php";

$hasil = $koneksi->query("SELECT nama, peran FROM tim ORDER BY urutan, id");
if (!$hasil) {
    http_response_code(500);
    header("Content-Type: application/json; charset=utf-8");
    echo json_encode(["error" => "Query gagal"]);
    exit;
}

$data = [];
while ($baris = $hasil->fetch_assoc()) {
    $data[] = $baris;
}

header("Content-Type: application/json; charset=utf-8");
echo json_encode($data, JSON_UNESCAPED_UNICODE);
