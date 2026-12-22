---
title: "Omzet Mibebi Tercatat. Kenapa Dana Masuk Berbeda?"
description: "Simulasi penutupan kasir Mibebi membantu mencocokkan penjualan harian dengan pencairan yang masuk pada hari berbeda."
lang: id
date: 2026-12-22
tags: ["Mibebi","Kasir","Rekonsiliasi"]
cover: "/articles/mibebi-omzet-pencairan-beda.webp"
coverAlt: "Kasir dan pemilik kedai membandingkan catatan transaksi saat tutup toko."
relatedProjects: ["mibebi"]
relatedArticles: ["mibebi-pos-kafe-operasional","mibebi-transaksi-void-laporan-konsisten"]
links:
  - label: "Situs Mibebi"
    href: "https://www.mibebi.com/"
draft: false
---

Pemilik menutup kedai dan membaca omzet harian. Jumlah yang masuk ke rekening lebih kecil, padahal tim yakin semua transaksi sudah dicatat. Jika kedua angka dibandingkan tanpa melihat waktu dan jenis pembayaran, selisih normal bisa tampak seperti uang hilang.

[Mibebi](/projects/mibebi) mendokumentasikan transaksi harian dan dasbor omzet untuk pemilik. Rekonsiliasi berikut menggunakan laporan penjualan bersama catatan pencairan terpisah. Contohnya tidak mengasumsikan Mibebi menarik mutasi bank atau menghitung jadwal pencairan secara otomatis.

## Cocokkan hari transaksi dan hari pencairan

Dalam **simulasi**, laporan Senin memuat Rp900.000 penjualan selesai, terdiri dari Rp300.000 tunai dan Rp600.000 pembayaran digital. Penyedia pembayaran mencairkan bagian digital Selasa dengan potongan contoh Rp6.000, sehingga rekening menerima Rp594.000. Asumsinya, tidak ada pembatalan atau pengembalian, pembayaran tunai masih di laci, dan seluruh pembayaran digital masuk dalam satu pencairan. Potongan tersebut adalah asumsi hitung, bukan tarif penyedia tertentu.

Pemilik dapat menjelaskan selisih dengan menempatkan penjualan berdasarkan hari transaksi dan dana berdasarkan hari masuk. [Alur pesanan hingga laporan harian Mibebi](/articles/mibebi-pos-kafe-operasional) memberi konteks untuk memilih angka penjualan yang diperiksa. Jika laporan pencairan yang dipakai memiliki pengenal transaksi, cocokkan pengenal tersebut sebelum membandingkan masing-masing total.

## Susun selisih yang masih menunggu bukti

Catat transaksi yang belum terlihat di pencairan, biaya yang didukung dokumen, dan transaksi yang statusnya berubah. [Pembahasan transaksi void dan laporan](/articles/mibebi-transaksi-void-laporan-konsisten) memberi contoh mengapa perubahan status juga perlu diketahui saat dua catatan dibandingkan. Catatan sementara memudahkan pemilik melihat apakah selisih sudah dijelaskan atau masih membutuhkan pemeriksaan.

Saat tutup hari, simpan angka penjualan dan daftar pembayaran digital yang belum dipadankan. Periksa kembali setelah pencairan berikutnya. Penutupan menjadi lebih mudah diaudit karena setiap selisih punya alasan sementara atau bukti, dan tim dapat membedakan keterlambatan pencairan dari perubahan transaksi.
