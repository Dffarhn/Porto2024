---
title: "KeepUp: Mencocokkan Ringkasan PDF dan Excel"
description: "Cara memeriksa kesesuaian cakupan, jumlah baris, dan pembulatan antara ekspor PDF dan Excel dalam alur riset KeepUp."
lang: id
date: 2026-12-16
tags: ["KeepUp","Ekspor Data","Riset"]
cover: "/articles/keepup-rekonsiliasi-pdf-excel.webp"
coverAlt: "Dua peneliti membandingkan laporan cetak dan tampilan laptop."
relatedProjects: ["keepup"]
relatedArticles: ["keepup-pipeline-riset-aman-terstruktur","keepup-skor-otomatis-interpretasi-ai"]
links:
  - label: "Proyek KeepUp"
    href: "https://www.daffaraihan.my.id/projects/keepup"
draft: false
---

Dalam satu rapat riset, pembaca PDF bisa menyebut angka yang berbeda dari rekan yang membuka Excel. Selisih kecil dapat berasal dari pembulatan. Selisih jumlah responden bisa menunjukkan aturan cakupan yang berbeda. [KeepUp](/projects/keepup), backend untuk riset kesehatan mental di UII, mendukung pembuatan otomatis kedua format. Setiap format melayani pekerjaan berbeda, sehingga kesesuaian makna angka lebih penting daripada kesamaan tata letak.

## Buat pembanding dari data sintetis

Mulai dengan data contoh yang bisa dihitung tangan. Masukkan beberapa baris lengkap serta satu baris dengan jawaban kosong pada variabel yang diringkas. Tetapkan aturan sebelum membuka ekspor. Misalnya, jumlah partisipan tetap mencakup semua baris yang memenuhi cakupan studi, sedangkan rata-rata variabel hanya memakai jawaban valid. Tuliskan penyebut yang diharapkan untuk setiap angka agar selisih memiliki penjelasan yang dapat ditinjau.

Panduan [alur laporan otomatis KeepUp](/articles/keepup-pipeline-riset-aman-terstruktur) mengenalkan kedua format sebagai bagian dari pipeline riset. Untuk uji paritas, buat PDF dan Excel dari cakupan yang sama. Rekonsiliasi ringkasan PDF dengan hitungan dari baris Excel. Jika angkanya berbeda, telusuri tahap pemilihan data, penghitungan, lalu penyajian. Urutan itu membantu tim menemukan apakah masalah terjadi saat data dipilih atau saat nilai ditampilkan.

## Beri nama pada perbedaan yang wajar

Misalnya, nilai 3,145 dalam data contoh dapat muncul sebagai 3,15 jika PDF hanya menampilkan dua desimal dengan aturan pembulatan tertentu. Simpan aturan yang sama dalam catatan pengujian. Jika pembaca perlu menghitung ulang, tentukan presisi sumber yang tersedia dan jelaskan presisi tampilan. Sebaliknya, satu baris yang dikeluarkan tanpa alasan tertulis perlu ditelusuri sebelum dua laporan dipakai bersama.

Uji ini berfokus pada angka terstruktur. [Pembahasan skor otomatis dan interpretasi AI dalam KeepUp](/articles/keepup-skor-otomatis-interpretasi-ai) memberi konteks untuk tahap berikutnya. Peneliti dapat memeriksa bahwa laporan menyepakati cakupan dan hasil perhitungan sebelum menggunakan narasi untuk membaca pola. Dengan data sintetis yang kecil, aturan ini bisa diulang ketika format laporan atau definisi variabel berubah.
