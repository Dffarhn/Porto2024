---
title: "Flux Mendukung 55 Bahasa. Versi Mana yang Melayani?"
description: "Flux STT v1.5 menambah cakupan bahasa. Pelajari cara menguji versi yang benar sebelum alias Deepgram berpindah."
lang: id
date: 2026-12-20
tags: ["Deepgram","Speech-to-Text","Versi Model"]
cover: "/articles/deepgram-flux-versi-transkripsi.webp"
coverAlt: "Dua teknisi audio memeriksa hasil percakapan dari headset di studio."
relatedProjects: []
relatedArticles: ["gemini-transcribe-1-uji-kelengkapan","gemini-live-duplex-selaan"]
links:
  - label: "Catatan rilis Deepgram"
    href: "https://developers.deepgram.com/changelog/2026/12/17"
  - label: "Siklus versi Flux"
    href: "https://developers.deepgram.com/docs/flux/model-versions"
draft: false
---

Aplikasi suara bisa terus berjalan selama uji coba meski masih menerima keluaran model lama. Jika pengembang memakai nama alias dan menganggapnya selalu menunjuk versi terbaru, evaluasi di satu lingkungan mungkin mengukur model yang berbeda dari evaluasi di lingkungan lain.

[Deepgram merilis Flux STT v1.5 pada 17 Desember 2026](https://developers.deepgram.com/changelog/2026/12/17). Untuk varian multibahasa, cakupan naik dari 10 bahasa pada v1.0 menjadi 55 pada v1.5. Rilis itu juga menambahkan informasi bahasa per kata dalam pesan TurnInfo pada varian multibahasa. Jumlah bahasa menunjukkan cakupan yang dinyatakan penyedia. Kinerja pada nama daerah, angka, atau percakapan yang berganti bahasa tetap perlu diukur dengan sampel sendiri.

## Rekam versi ketika koneksi terbuka

Saat rilis, alias lama masih menunjuk v1.0. Versi baru dapat dipilih secara eksplisit, dan pesan Connected kini melaporkan versi yang melayani stream. Deepgram menyatakan akan mengumumkan perpindahan alias minimal 30 hari sebelumnya. Masukkan versi aktual ke catatan evaluasi agar hasil sebelum dan sesudah perpindahan tetap dapat ditelusuri. Gunakan [dokumentasi siklus versi Flux](https://developers.deepgram.com/docs/flux/model-versions) untuk mengikuti jadwal masing-masing varian.

## Bandingkan percakapan yang sama

Pilih audio yang mewakili kondisi pemakaian, termasuk jawaban singkat, istilah khas, dan pergantian bahasa. Jalankan rekaman yang sama pada kedua versi. Catat jumlah entitas penting yang benar dari seluruh entitas yang diharapkan, serta jumlah respons pendek yang hilang. Pisahkan hasil menurut bahasa supaya peningkatan pada satu kelompok tidak menutupi penurunan pada kelompok lain. [Uji kelengkapan transkripsi](/articles/gemini-transcribe-1-uji-kelengkapan) membantu menyusun pemeriksaan bagian audio yang terlewat.

Aplikasi percakapan juga membutuhkan pemeriksaan waktu. Jika hasil teks benar tetapi giliran pengguna terpotong, dampaknya tetap terasa. Lihat [cara menguji selaan dalam percakapan langsung](/articles/gemini-live-duplex-selaan) untuk menyiapkan variasi jeda dan selaan. Sebelum memindahkan trafik, pastikan versi aktual tercatat dan tetapkan kriteria penerimaan untuk bahasa serta alur yang penting bagi pengguna.
