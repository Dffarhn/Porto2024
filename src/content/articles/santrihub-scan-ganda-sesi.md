---
title: "Kartu SantriHub Terpindai Dua Kali. Berapa yang Hadir?"
description: "Simulasi pemindaian ganda untuk memeriksa apakah rekap SantriHub menghitung peserta per sesi secara konsisten."
lang: id
date: 2026-12-18
tags: ["SantriHub","Barcode","Absensi"]
cover: "/articles/santrihub-scan-ganda-sesi.webp"
coverAlt: "Petugas pesantren memindai kartu santri menggunakan ponsel."
relatedProjects: ["santrihub"]
relatedArticles: ["santrihub-absensi-barcode-per-sesi","santrihub-kartu-barcode-sebelum-sesi"]
links:
  - label: "Proyek SantriHub"
    href: "https://www.daffaraihan.my.id/projects/santrihub"
draft: false
---

Saat antrean bergerak, seorang santri bisa menunjukkan kartu dua kali karena belum yakin pemindaian pertama berhasil. Petugas melihat dua percobaan, sementara rekap kehadiran perlu menjawab berapa orang yang hadir. [SantriHub](/projects/santrihub) mendokumentasikan penggunaan barcode untuk absensi per sesi. Kondisi ketika kartu yang sama dipindai ulang memberi kasus konkret untuk menguji apakah antarmuka dan rekap menghitung hal yang sama.

## Pisahkan jumlah pemindaian dari jumlah peserta

**Simulasi:** dalam satu sesi, 20 santri berbeda menyodorkan kartu. Tiga di antaranya memindai ulang sekali, sehingga petugas melakukan 23 pemindaian. Dengan asumsi setiap santri seharusnya dihitung satu kali pada sesi yang sama, rekap yang diharapkan berisi 20 peserta hadir. Angka ini menggambarkan skenario uji, bukan hasil pengukuran SantriHub.

Mulailah dengan dua kartu latihan dan satu sesi uji. Pindai kartu pertama, pindai kartu kedua, lalu ulangi kartu pertama. Cek apakah petugas bisa mengetahui bahwa peserta pertama sudah tercatat dan apakah jumlah hadir tetap sesuai dengan dua orang yang berbeda. [Alur absensi barcode per sesi](/articles/santrihub-absensi-barcode-per-sesi) menjelaskan mengapa sesi menjadi bagian penting dari pencatatan.

## Ulangi pemindaian pada sesi berbeda

Buka sesi latihan kedua, lalu pindai kartu pertama lagi. Catatan kehadiran pada sesi kedua seharusnya dapat dibuat secara terpisah dari sesi pertama. Jika pemindaian berulang ditangani terlalu luas, petugas mungkin kesulitan memakai kartu yang sama untuk dua pertemuan yang sah. Periksa hasil untuk masing-masing sesi agar perbedaan antara pengulangan dan pemakaian yang sah terlihat jelas.

[Persiapan kartu barcode sebelum sesi](/articles/santrihub-kartu-barcode-sebelum-sesi) membantu mengurangi penanganan kartu bermasalah. Untuk pengujian pemindaian ulang, catat juga pesan yang terlihat oleh petugas. Pesan yang menjelaskan status mengurangi kebutuhan menebak apakah peserta perlu mengulang langkah. Dengan dua sesi contoh dan beberapa kartu, tim bisa memeriksa konsistensi rekap sekaligus memahami bagaimana petugas melanjutkan antrean ketika satu kartu muncul kembali.
