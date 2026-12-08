---
title: "HalalMate: Pencarian Restoran dari Peta ke Shortlist"
description: "Demo HalalMate memisahkan pencarian restoran dari pemeriksaan halal, dengan pilihan jarak, rating, harga, dan daftar tempat yang disimpan."
lang: id
date: 2026-12-09
tags: ["HalalMate", "Google Maps", "Flutter", "UX", "Produk Digital"]
cover: "/articles/halalmate-restoran.webp"
coverAlt: "Wisatawan Muslim melihat pilihan tempat makan di ponsel saat menjelajahi kawasan kuliner Yogyakarta."
relatedProjects: ["halalmate"]
relatedArticles: ["ocr-ai-label-makanan-halalmate"]
links: []
draft: false
---

Saat mencari makanan ketika bepergian, seseorang biasanya perlu menyelesaikan dua pertanyaan berbeda: tempat mana yang cocok untuk dikunjungi, dan seberapa kuat informasi yang mendukung klaim halal tempat tersebut? HalalMate sudah memiliki integrasi Google Maps sebagai bagian dari produk. Sudut artikel ini melihat sisi pencarian tempat makan—sebuah alur yang melengkapi pembahasan sebelumnya tentang OCR label produk.

## Dari lokasi ke daftar pilihan

Pada [halaman proyek HalalMate](/projects/halalmate), integrasi Maps tercatat sebagai salah satu fitur aplikasi. Untuk menjelaskan pengalaman pencarian, saya membuat [demo interaktif pencarian restoran HalalMate](/projects/halalmate/demo). Di sana pengguna memilih konteks lokasi Yogyakarta, melihat kartu restoran, lalu mengurutkan daftar menurut jarak, rating, atau harga. Pengguna juga dapat membuka detail tempat dan menyimpan pilihan ke daftar bookmark.

Urutan ini membantu memecah keputusan besar menjadi tindakan kecil. Pengunjung tidak harus langsung menentukan “restoran terbaik”; ia dapat lebih dulu mempersempit daftar berdasarkan kebutuhan saat itu. Jika waktu terbatas, jarak bisa menjadi prioritas. Jika sedang membandingkan reputasi, rating lebih mudah dipindai. Jika anggaran menjadi pertimbangan, urutan harga menawarkan cara lain untuk melihat pilihan.

Ketiga filter itu sengaja tampil sebagai pilihan terpisah. Jarak, rating, dan harga bukan ukuran yang saling menggantikan. Satu angka gabungan berisiko menyembunyikan alasan suatu tempat muncul di urutan teratas. Dengan kriteria yang terlihat, pengguna dapat memahami apa yang sedang mereka optimalkan dan mengganti pilihan ketika kebutuhannya berubah.

## Penemuan tempat bukan bukti sertifikasi

Demo juga memperlihatkan kolom untuk menempelkan tautan Google Maps. Namun, penting membedakan rancangan antarmuka dari kemampuan produk yang benar-benar berjalan. Kode demo menggunakan daftar restoran dan tautan contoh yang ditulis untuk demonstrasi; respons pemeriksaan dibuat simulatif, tombol navigasi tidak membuka Maps, dan tidak ada backend yang mengambil data langsung. Karena itu, demo bukan verifikasi nyata terhadap restoran, menu, ulasan, ataupun sertifikat halal.

Batas ini mengarahkan satu keputusan pengalaman pengguna yang penting: aplikasi sebaiknya tidak menyamakan “tempat ditemukan di peta” dengan “status halal telah dibuktikan”. Nama tempat, jarak, dan ulasan membantu proses menemukan kandidat. Status sertifikasi memerlukan sumber dan bukti yang berbeda. Dalam implementasi yang memakai data langsung, asal informasi dan waktu pembaruannya perlu dijelaskan agar orang tahu apakah mereka sedang melihat petunjuk awal atau verifikasi resmi.

## Kenapa daftar simpan berguna

Bookmark menunda keputusan tanpa memaksa pengguna mengingat nama tempat dari layar sebelumnya. Dalam perjalanan, seseorang dapat membandingkan beberapa opsi, kembali ke daftar simpan, lalu memeriksa detailnya lagi. Fitur kecil seperti ini menjaga alur tetap dapat dipindai, terutama ketika pengguna belum siap memilih saat itu juga.

Bagi saya, pembelajaran dari alur ini adalah memisahkan tiga pekerjaan: menemukan tempat, membandingkan kandidat, dan menilai bukti klaim. [Artikel OCR HalalMate](/articles/ocr-ai-label-makanan-halalmate) membahas pemeriksaan informasi dari kemasan; alur peta di sini berangkat dari kebutuhan berbeda. Keduanya baru terasa jelas bagi pengguna ketika setiap layar menerangkan data apa yang sedang dilihat dan apa yang belum bisa disimpulkan.
