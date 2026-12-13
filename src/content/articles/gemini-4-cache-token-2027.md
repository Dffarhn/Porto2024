---
title: "Gemini 4: Menghitung Biaya Cache Mulai Januari"
description: "Google mengumumkan tarif tulis cache Gemini 4 pada 11 Desember. Pelajari cara membandingkan biaya tulis dan manfaat baca ulang."
lang: id
date: 2026-12-13
tags: ["Gemini 4","Prompt Caching","Biaya API"]
cover: "/articles/gemini-4-cache-token-2027.webp"
coverAlt: "Dua insinyur meninjau tampilan pemakaian AI di depan monitor."
relatedProjects: []
relatedArticles: ["gemini-transcribe-1-uji-kelengkapan","anthropic-model-7-penilaian-risiko"]
links:
  - label: "Catatan rilis resmi Gemini API"
    href: "https://aistudio.google.com/docs/changelog#12-11-2026"
draft: false
---

Pada 11 Desember 2026, [Google mengumumkan perubahan prompt caching Gemini 4](https://aistudio.google.com/docs/changelog#12-11-2026) yang akan berlaku pada 12 Januari 2027. Untuk penulisan cache, tarif token akan menjadi 1,25 kali tarif masukan dasar. Google juga menyebut jendela minimum lima menit dengan diskon pembacaan 95 persen serta opsi menonaktifkan penulisan untuk permintaan tertentu.

## Cari bagian yang benar-benar berulang

Bayangkan sebuah layanan mengolah banyak pertanyaan dengan panduan produk yang sama. Panduan itu berpotensi dibaca ulang, sedangkan pertanyaan baru tetap berubah. Untuk mengestimasi biaya, hitung token pada bagian tetap dan catat berapa kali bagian itu digunakan kembali dalam rentang waktu yang relevan. Aplikasi yang menerima lonjakan singkat bisa memiliki pola berbeda dari aplikasi yang menerima permintaan berjeda panjang.

Pisahkan perkiraan dari hasil pengukuran. Suatu permintaan dapat terlihat mirip karena memakai instruksi yang sama, namun detail format dan isi bisa berbeda. Gunakan distribusi permintaan yang mewakili lalu lintas, termasuk kasus yang datang sesekali.

## Bandingkan biaya per pemakaian ulang

Sebagai ilustrasi aritmetika dengan tarif yang diumumkan, tetapkan biaya membaca satu bagian tanpa cache sebesar satu satuan. Jika satu penulisan diikuti satu pembacaan yang memenuhi diskon, total untuk bagian itu menjadi 1,30 satuan dibanding dua satuan pada dua pembacaan harga dasar. Jika tidak pernah dibaca ulang, penulisan menghabiskan 1,25 satuan. Contoh ini hanya membandingkan token pada bagian tetap dengan asumsi pemakaian ulang tersebut. Total tagihan akan mencakup penggunaan lain sesuai konfigurasi.

## Ukur sebelum mengubah semua permintaan

Jalankan pengujian terbatas dengan dua kelompok. Kelompok pertama memakai cache dan kelompok kedua menjadi pembanding. Catat jumlah token tetap, pemakaian ulang, dan biaya per permintaan yang selesai. Terapkan pendekatan serupa dengan [uji migrasi Gemini Transcribe](/articles/gemini-transcribe-1-uji-kelengkapan): tetapkan ukuran untuk pekerjaan sendiri sebelum mengganti konfigurasi. [Pembahasan dua penilaian risiko Anthropic](/articles/anthropic-model-7-penilaian-risiko) juga mencontohkan pentingnya mencatat asumsi yang bisa mengubah keputusan. Dalam kasus cache, asumsi yang paling berguna untuk diperiksa adalah seberapa sering permintaan berikutnya dapat memakai bagian yang sudah ditulis.
