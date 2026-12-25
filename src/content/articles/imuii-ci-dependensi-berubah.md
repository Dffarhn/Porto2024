---
title: "Build IMUII Kemarin Lulus. Dependensinya Masih Sama?"
description: "Simulasi perubahan dependensi menunjukkan cara menelusuri hasil build IMUII ketika commit aplikasi dan masukan build tidak berubah bersamaan."
lang: id
date: 2026-12-25
tags: ["IMUII","CI/CD","Dependensi"]
cover: "/articles/imuii-ci-dependensi-berubah.webp"
coverAlt: "Pengembang meninjau hasil build bersama tim di meja kerja."
relatedProjects: ["imuii"]
relatedArticles: ["imuii-log-lintas-deployment","imuii-konfigurasi-antar-lingkungan"]
links:
  - label: "Proyek IMUII"
    href: "https://www.daffaraihan.my.id/projects/imuii"
draft: false
---

Commit aplikasi yang sama bisa dibangun dua kali dan menghasilkan perilaku berbeda. Saat hasil kedua gagal, melihat daftar perubahan kode saja dapat membuat tim mencari di tempat yang keliru. Versi dependensi saat build juga perlu diperiksa.

[IMUII](/projects/imuii) mendokumentasikan CI/CD otomatis, deployment, dan log. Contoh pemeriksaan berikut dapat dipakai tim yang mengelola proyek di platform tersebut. Versi yang benar-benar terpasang dapat diperiksa dari keluaran build atau berkas proyek, sesuai ekosistem paket yang digunakan.

## Bandingkan masukan dari dua build

Dalam **simulasi**, dua build memakai commit aplikasi yang sama. Build pertama memasang paket contoh versi 2.4.1, sementara build kedua memasang 2.4.2. Asumsinya instalasi mengizinkan versi patch baru dan hasil resolusi dependensi belum dikunci. Satu perubahan patch tersebut layak diperiksa, tetapi penyebab akhir perlu diuji. Versi runtime atau konfigurasi layanan juga dapat berubah antara dua percobaan.

Gunakan [log lintas deployment](/articles/imuii-log-lintas-deployment) untuk menemukan build pembanding dan waktu eksekusinya. Lalu cocokkan versi paket, runtime, dan perintah instalasi. Penelusuran lebih mudah jika versi yang terpasang terlihat pada keluaran build atau bisa dibaca dari artefak yang disimpan. Saat membagikan catatan, tampilkan versi dan pengenal build tanpa menyalin nilai konfigurasi yang sensitif.

## Pisahkan perbaikan cepat dari pembaruan terencana

Ulangi build di lingkungan uji dengan resolusi dependensi yang sama seperti build terakhir yang lulus. Jika kegagalan hilang, jalankan lagi skenario dengan versi patch baru dan cocokkan gejalanya. Perbandingan tersebut membantu mengisolasi perubahan sebelum tim memutuskan memperbarui paket atau menyelidiki masukan lain.

[Panduan memeriksa konfigurasi antarlingkungan](/articles/imuii-konfigurasi-antar-lingkungan) berguna ketika build yang sama memberi hasil berbeda antara staging dan produksi. Untuk deployment berikutnya, simpan pengenal commit dan masukan yang bisa direproduksi, termasuk berkas pengunci bila didukung. Dengan begitu, saat build gagal atau perlu diulang, tim bisa menguji perubahan satu per satu tanpa mencampur pembaruan paket dengan perubahan aplikasi.
