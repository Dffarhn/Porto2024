---
title: "KeepUp: Menguji Batas Akses Setiap Peran"
description: "KeepUp memakai autentikasi dan RBAC. Contoh pengujian ini menilai akses ke laporan riset melalui antarmuka dan permintaan langsung."
lang: id
date: 2026-12-12
tags: ["KeepUp","RBAC","Backend","Data Riset"]
cover: "/articles/keepup-uji-akses-per-peran.webp"
coverAlt: "Dua peneliti membandingkan tampilan laptop di ruang kerja kampus."
relatedProjects: ["keepup"]
relatedArticles: ["keepup-pipeline-riset-aman-terstruktur","keepup-skor-otomatis-interpretasi-ai"]
links:
  - label: "Demo portofolio KeepUp"
    href: "https://www.daffaraihan.my.id/projects/keepup/demo"
draft: false
---

Sebuah laporan riset dapat muncul di dashboard, dibuka dari tautan, atau tersedia sebagai unduhan. Jika tim menguji akses dari dashboard saja, mereka hanya memeriksa salah satu pintu. Dokumentasi [proyek KeepUp](/projects/keepup) menyebut autentikasi, kontrol akses berbasis peran atau RBAC, serta laporan otomatis PDF dan Excel. Kombinasi itu memberi contoh konkret untuk merancang uji akses.

## Mulai dari kebijakan yang bisa dibaca

Tentukan dulu siapa yang boleh membuka jenis laporan tertentu, dalam cakupan apa, dan lewat tindakan apa. Dalam contoh rencana uji, seorang peneliti dapat melihat laporan pada studi yang menjadi tanggung jawabnya. Akun lain mungkin hanya boleh membuka informasi yang berkaitan dengan dirinya. Kebijakan sebenarnya harus mengikuti desain penelitian dan keputusan pengelola. Contoh ini menggambarkan metode pengujian, karena matriks izin produksi tidak dipaparkan di portofolio.

Gunakan data sintetis. Buat dua akun dengan izin berbeda dan satu laporan contoh. Catat secara eksplisit hasil yang diharapkan dari setiap tindakan. Dengan begitu, ketika terjadi penolakan, tim dapat membedakan aturan yang memang berlaku dari perilaku sistem yang keliru.

## Periksa jalur membuka dan mengunduh

Mulai dari antarmuka. Setelah itu, coba membuka tautan yang sama dengan akun yang berbeda dalam lingkungan uji yang diizinkan. Lakukan pemeriksaan serupa pada PDF dan Excel bila keduanya tersedia untuk kasus tersebut. Hasil uji perlu mencatat apakah setiap jalur menerapkan keputusan akses yang sesuai dengan kebijakan. Uji ini tidak memerlukan data peserta asli.

Catat juga pengalaman pengguna yang sah. Pesan yang membantu perlu menjelaskan bahwa tindakan belum bisa dilanjutkan dan menyebut kanal bantuan yang tepat, dengan detail secukupnya. Ini penting untuk membedakan kebutuhan bantuan dari masalah teknis.

## Simpan hasil yang dapat diulang

[Pembahasan alur riset KeepUp](/articles/keepup-pipeline-riset-aman-terstruktur) memberi konteks tentang pelaporan dan peran. Sementara itu, [pemisahan skor dari interpretasi](/articles/keepup-skor-otomatis-interpretasi-ai) menunjukkan bahwa laporan bisa memuat beberapa jenis keluaran. Untuk setiap jenis, catat peran, cakupan, tindakan dan hasil uji, lalu ulangi ketika aturan berubah. Tim memperoleh daftar pemeriksaan yang bisa dipakai kembali saat menambah bentuk laporan atau mengubah tanggung jawab pengguna.
