---
title: "Model MoE Kehabisan Memori? llama.cpp Tambah Cache Disk"
description: "llama.cpp v1.3.0 menambah cache MoE berbasis disk dan opsi presisi baru. Pelajari cara menilai manfaatnya pada perangkat lokal."
lang: id
date: 2027-01-01
tags: ["llama.cpp", "AI Lokal", "MoE", "Cache", "Inferensi"]
cover: "/articles/llama-cpp-cache-disk-moe.webp"
coverAlt: "Ilustrasi insinyur memeriksa komputer dan penyimpanan SSD dengan diagram blok memori di layar."
relatedProjects: []
relatedArticles: ["muse-glimmer-konteks-memori-lokal", "gemini-4-cache-token-2027"]
links:
  - label: "Catatan rilis resmi llama.cpp v1.3.0"
    href: "https://github.com/ggml-org/llama.cpp/releases/tag/v1.3.0"
draft: false
---

Menjalankan model mixture of experts (MoE) di komputer lokal bisa sulit ketika bobot model melampaui memori yang tersedia. Membaca bobot yang dibutuhkan dari penyimpanan membawa pertanyaan lain. Seberapa besar waktu tunggu bertambah ketika cache belum berisi data yang diperlukan?

[Rilis llama.cpp v1.3.0 pada 31 Desember 2026](https://github.com/ggml-org/llama.cpp/releases/tag/v1.3.0) menambahkan tingkat cache host yang ditopang disk untuk MoE, pemanasan cache, dan opsi penyesuaian otomatis. Catatan rilis juga menyebut dukungan aktivasi BF16 serta cache prompt server persisten. Fitur tersebut menyasar bagian penggunaan memori yang berbeda.

## Apa yang berubah pada cache?

Dalam model MoE, pemilihan pakar menentukan bagian jaringan yang dipakai untuk suatu masukan. Bobot seluruh pakar tetap perlu tersedia agar pemilihan berikutnya dapat dilayani. Cache dengan dukungan disk memberi pilihan tambahan ketika seluruh data yang ingin dipertahankan tidak muat di memori host. Kecepatan penyimpanan dan pola penggunaan pakar akan memengaruhi manfaatnya.

Catatan rilis menyebut opsi parameter cache host dan penyesuaian otomatis. Pengguna perlu memeriksa dokumentasi versi yang dipasang dan dukungan backend sebelum mengandalkan konfigurasi tertentu. Rilis ini tidak menjamin kenaikan kecepatan yang sama untuk semua model dan perangkat.

## Memahami ukuran data

BF16 memakai 16 bit per elemen, setara dua byte. Sebagai contoh hitung ukuran mentah, satu juta elemen BF16 membutuhkan dua juta byte, sedangkan satu juta elemen FP32 membutuhkan empat juta byte. Perbandingan ini hanya menghitung penyimpanan elemen tanpa metadata, buffer, atau salinan tambahan. Dukungan aktivasi BF16 dalam rilis tidak berarti ukuran seluruh bobot atau total penggunaan memori otomatis turun separuh.

Cache prompt persisten juga berbeda dari cache bobot pakar. [Ulasan cache token Gemini](/articles/gemini-4-cache-token-2027) membahas biaya penggunaan ulang konteks pada layanan terkelola. Sementara itu, [pembahasan memori model lokal](/articles/muse-glimmer-konteks-memori-lokal) memberi konteks untuk memisahkan kebutuhan memori model dari konteks yang diproses.

## Uji sebelum mengandalkan disk

Jalankan model dan masukan yang sama pada konfigurasi tanpa serta dengan cache disk. Catat penggunaan RAM, waktu hingga token pertama, kecepatan keluaran, dan aktivitas disk. Pisahkan pengujian awal dari pengulangan setelah cache hangat agar hasilnya dapat dibandingkan.

Jika disk menjadi hambatan, pertimbangkan model lebih kecil atau penempatan bobot yang sesuai dengan perangkat. Gunakan hasil pengukuran pada beban kerja sendiri untuk memilih konfigurasi sebelum membuka layanan kepada pengguna lain.
