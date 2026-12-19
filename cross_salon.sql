-- Database Cross Salon (MySQL / MariaDB, bisa diimpor lewat phpMyAdmin)
CREATE DATABASE IF NOT EXISTS cross_salon
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE cross_salon;

DROP TABLE IF EXISTS tim;
CREATE TABLE tim (
  id     INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nama   VARCHAR(100) NOT NULL,
  peran  VARCHAR(60)  NOT NULL DEFAULT 'Anggota',
  urutan TINYINT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (id)
) ENGINE=InnoDB;

INSERT INTO tim (nama, peran, urutan) VALUES
  ('Tiur Simanjuntak',   'Pemilik', 1),
  ('Renata Manalu',      'Anggota', 2),
  ('Cintia Simanjuntak', 'Anggota', 3),
  ('Jupani',             'Anggota', 4),
  ('Ika Aritonang',      'Anggota', 5);

-- Contoh mengubah peran:
-- UPDATE tim SET peran = 'Stylist' WHERE nama = 'Renata Manalu';
