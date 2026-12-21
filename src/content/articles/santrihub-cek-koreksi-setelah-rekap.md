---
title: "Rekap SantriHub Sudah Dibagikan. Ada Koreksi, Lalu?"
description: "Simulasi satu koreksi absensi menunjukkan cara menyelaraskan salinan laporan SantriHub yang sudah dibagikan."
lang: id
date: 2026-12-21
tags: ["SantriHub","Absensi","Rekap"]
cover: "/articles/santrihub-cek-koreksi-setelah-rekap.webp"
coverAlt: "Staf pesantren memeriksa catatan kehadiran di samping tablet dan kartu."
relatedProjects: ["santrihub"]
relatedArticles: ["santrihub-pdf-excel-laporan","santrihub-membedakan-izin-dan-absen"]
links:
  - label: "Proyek SantriHub"
    href: "https://www.daffaraihan.my.id/projects/santrihub"
draft: false
---

Staf sudah mengirim rekap kehadiran kepada admin. Setelah itu, bukti izin untuk seorang santri masuk. Jika staf hanya mengubah catatan yang menjadi sumber rekap, penerima salinan sebelumnya masih bisa mengutip angka lama. Pertanyaannya bergeser dari cara memilih status ke cara memastikan penerima memakai laporan yang tepat.

[SantriHub](/projects/santrihub) mendokumentasikan absensi per sesi serta laporan PDF dan Excel. Alur peninjauan berikut bisa dijalankan oleh petugas dengan catatan pendamping. Repo mendokumentasikan ekspor laporan, sehingga penggunaan penanda revisi dalam contoh ini merupakan praktik yang dapat diterapkan di luar berkas hasil ekspor.

## Tunjukkan apa yang berubah

Dalam **simulasi**, satu sesi memiliki 30 peserta, dengan rekap awal 27 hadir, 1 izin, dan 2 absen. Bukti yang datang kemudian mengubah satu status absen menjadi izin. Jumlah peserta dan jumlah hadir tetap, tetapi rekap yang sudah dikoreksi berisi 2 izin dan 1 absen. Pembacaan persentase kehadiran saja tidak mendeteksi pergeseran tersebut. Asumsinya, hanya ada satu perubahan status dan identitas sesi tidak berubah.

[Panduan membedakan izin dan absen](/articles/santrihub-membedakan-izin-dan-absen) membantu petugas menentukan kategori berdasarkan informasi yang diterima. Ketika koreksi disetujui, tulis alasan singkat dan identitas sesi di catatan internal. Hindari menyalin rincian pribadi yang tidak dibutuhkan penerima laporan.

## Samakan versi yang beredar

Bila laporan perlu dibagikan ulang, gunakan tanggal atau penanda revisi yang mudah dibedakan. Periksa bahwa jumlah kategori pada keluaran baru sesuai catatan yang sudah diperbaiki. Jika tim memakai dua format, [panduan laporan PDF dan Excel SantriHub](/articles/santrihub-pdf-excel-laporan) memberi konteks tentang kegunaan masing-masing. Tentukan satu tautan atau lokasi berkas yang menjadi rujukan tim agar angka lama tidak ikut masuk ke ringkasan berikutnya.

Sebelum menutup koreksi, minta petugas lain mengulang pemeriksaan dari identitas sesi sampai hitungan kategori. Sampaikan perubahan kepada penerima salinan yang perlu mengambil tindakan. Pada rekap berikutnya, tim dapat memeriksa penanda revisi terlebih dulu sebelum memakai angka dari berkas yang diunduh sebelumnya.
