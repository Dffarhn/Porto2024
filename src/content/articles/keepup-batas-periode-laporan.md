---
title: "Kenapa Jumlah Respons Laporan Bisa Berbeda di KeepUp?"
description: "Simulasi laporan KeepUp untuk menguji batas periode, zona waktu, dan respons yang masuk tepat sebelum atau sesudah tengah malam."
lang: id
date: 2026-12-17
tags: ["KeepUp","Pelaporan Riset","Zona Waktu"]
cover: "/articles/keepup-batas-periode-laporan.webp"
coverAlt: "Peneliti kampus membahas tanggal penutupan laporan dengan kalender dan laptop."
relatedProjects: ["keepup"]
relatedArticles: ["keepup-rekonsiliasi-pdf-excel","keepup-pipeline-riset-aman-terstruktur"]
links:
  - label: "Proyek KeepUp"
    href: "https://www.daffaraihan.my.id/projects/keepup"
draft: false
---

Tim riset membuka laporan bulanan dan menemukan perbedaan jumlah respons. Kedua pembaca sama-sama memilih bulan yang terlihat benar. Yang belum tentu sama adalah aturan untuk memasukkan respons di sekitar tengah malam. [KeepUp](/projects/keepup) mendokumentasikan laporan PDF dan Excel otomatis untuk alur riset. Skenario ini memakai fitur tersebut sebagai konteks untuk menguji batas periode, tanpa mengasumsikan cara implementasinya.

## Mulai dari definisi hari yang dipakai tim

Tentukan apakah bulan mengikuti waktu lokal lokasi studi atau zona lain yang disepakati. Tetapkan juga peristiwa yang menempatkan baris ke periode, misalnya waktu pengiriman akhir jika peristiwa itu tersedia. Dua pembaca yang menyebut bulan sama masih bisa melewatkan baris yang berbeda bila satu memakai waktu pengisian awal dan satu memakai waktu pengiriman.

**Simulasi:** siapkan 12 respons yang jelas berada di dalam Desember waktu Jakarta, satu tambahan pada 31 Desember pukul 23.59 WIB, dan satu lagi pada 1 Januari pukul 00.01 WIB. Dengan asumsi periode berakhir tepat saat Januari dimulai dan pengiriman menjadi acuan, laporan Desember seharusnya berisi 13 dari 14 respons contoh. Jika kedua respons di batas masuk Desember, hasilnya menjadi 14. Contoh ini memakai data sintetis, bukan data riset KeepUp.

## Pakai batas yang sama saat meninjau dua ekspor

Artikel tentang [rekonsiliasi ringkasan PDF dan Excel](/articles/keepup-rekonsiliasi-pdf-excel) membahas perbedaan jumlah baris dan pembulatan. Untuk uji periode, cocokkan juga identitas baris contoh yang berada tepat sebelum dan setelah batas. Jumlah akhir yang kebetulan sama masih bisa menyembunyikan dua baris yang tertukar.

[Ulasan alur laporan otomatis KeepUp](/articles/keepup-pipeline-riset-aman-terstruktur) menjelaskan tempat ekspor dalam pekerjaan tim riset. Saat laporan dikirim, sertakan periode, zona waktu, dan dasar tanggal yang dipakai. Dengan informasi tersebut, pembaca dapat mengulang hitungan pada sumber yang sama atau menjelaskan selisih tanpa mengakses catatan pribadi peserta. Mulai dari satu pasangan respons di sekitar tengah malam sebelum menambah kondisi uji lain.
