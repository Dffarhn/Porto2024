---
title: "OCR dan AI untuk Membaca Label Makanan"
description: "HalalMate memadukan OCR dan AI untuk membantu Muslim traveler memahami informasi pada label makanan, dengan rujukan tambahan ke sertifikasi resmi."
date: 2026-12-07
tags: ["OCR", "AI", "Halal Food", "Mobile App"]
cover: "/articles/ocr-ai-label-makanan-halalmate.webp"
coverAlt: "Label kemasan makanan dipindai dan informasinya dibaca dengan bantuan OCR dan AI."
relatedProjects: ["halalmate"]
relatedArticles: ["chatbot-pesantren-berbasis-dokumen"]
links:
  - label: "Google ML Kit: Text Recognition"
    href: "https://developers.google.com/ml-kit/vision/text-recognition/v2"
  - label: "OpenAI API documentation"
    href: "https://platform.openai.com/docs/overview"
  - label: "Cek Produk Halal BPJPH"
    href: "https://bpjph.halal.go.id/cari/sertifikat"
draft: false
---

Membaca label makanan saat bepergian tidak selalu mudah. Tulisan kecil, istilah bahan yang asing, atau informasi yang tersebar di kemasan dapat membuat orang perlu waktu lebih lama untuk memahami produk yang sedang dipertimbangkan.

**[HalalMate](/projects/halalmate)** adalah aplikasi mobile berbasis AI yang saya kerjakan pada backend dan pipeline AI untuk membantu Muslim traveler memeriksa informasi makanan. Proyek ini menggunakan OCR untuk pemindaian label, OpenAI dalam pipeline AI, dan integrasi Google Maps.

## Dari gambar label menjadi informasi yang bisa dibaca

Secara umum, OCR membantu mengubah teks di dalam gambar menjadi teks digital. Setelah informasi label tersedia sebagai teks, komponen AI dapat membantu menafsirkan informasi itu dalam konteks yang relevan bagi pengguna. Ini penjelasan tingkat produk; detail teknis tiap tahap bergantung pada implementasi.

Alur seperti ini membuat pengalaman yang lebih praktis daripada meminta pengguna mengetik ulang seluruh informasi pada kemasan. Namun hasilnya tetap bergantung pada kualitas foto dan keterbacaan tulisan. Cahaya, pantulan plastik, kemiringan kemasan, atau label yang buram dapat membuat teks terbaca kurang tepat.

Karena itu, pengalaman produk sebaiknya mempertahankan teks hasil pemindaian agar pengguna dapat memeriksanya. Sistem juga perlu menyampaikan batas keyakinan dan menghindari kesimpulan yang lebih kuat daripada informasi yang tersedia.

## Bantuan AI bukan sertifikat halal

Nama dan komposisi bahan dapat membantu pengguna memahami sebuah produk, tetapi pembacaan label oleh AI tidak sama dengan pemeriksaan sertifikat halal resmi. Jika pengguna ingin memverifikasi sertifikat, rujukannya adalah layanan **[Cek Produk Halal BPJPH](https://bpjph.halal.go.id/cari/sertifikat)**.

Pembedaan ini penting untuk aplikasi apa pun yang memberi dukungan pada keputusan konsumen. Antarmuka perlu menjelaskan apakah sistem sedang membaca teks, memberi interpretasi, atau menunjukkan hasil pemeriksaan dari sumber resmi. Ketiganya adalah hal yang berbeda.

Untuk gambaran umum tentang text recognition, **[dokumentasi Google ML Kit](https://developers.google.com/ml-kit/vision/text-recognition/v2)** menjelaskan bagaimana OCR mengenali teks dan struktur di dalam gambar. HalalMate mencantumkan OCR dan OpenAI dalam pipeline-nya; tautan tersebut merupakan referensi umum, bukan klaim bahwa proyek menggunakan ML Kit.

## Mengevaluasi sistem di kondisi nyata

Proyek HalalMate mencatat 93% classification accuracy dan 100% recall pada evaluasi yang dicantumkan di profil proyek, serta meraih Silver Medal di INDES 2025 dan Best Paper di Automata 2025. Angka evaluasi perlu dibaca bersama dataset dan metode pengujiannya; angka itu bukan jaminan bahwa setiap foto produk di kondisi nyata akan memberi hasil yang sama.

Dalam produk seperti ini, evaluasi tidak berhenti pada kemampuan model membaca satu label yang jelas. Foto dari berbagai jenis kemasan, ukuran tulisan, pantulan, dan bahasa perlu ikut dipertimbangkan. Saat sistem ragu, alur terbaik adalah membantu pengguna memeriksa kembali, bukan menyembunyikan ketidakpastian.

Cara membatasi jawaban AI berdasarkan sumber juga terlihat pada **[chatbot pesantren AHLAN](/articles/chatbot-pesantren-berbasis-dokumen)**. AHLAN merujuk pada dokumen sekolah, sedangkan HalalMate memproses informasi dari label. Keduanya menunjukkan pentingnya menyebutkan dari mana informasi berasal dan kapan pengguna perlu melakukan verifikasi tambahan.

HalalMate memperlihatkan bagaimana **OCR dan AI pada aplikasi mobile** dapat membantu menerjemahkan informasi kemasan menjadi pengalaman yang lebih mudah dipahami. Tujuannya adalah membantu pengguna mengambil langkah berikutnya dengan lebih jelas, sambil tetap mengarahkan pemeriksaan sertifikasi ke sumber resminya.
