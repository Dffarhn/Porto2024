---
title: "Selaan Suara Terlewat? MiniCPM-o 5.5 Buka Bobot"
description: "MiniCPM-o 5.5 membuka bobot model audio-video dupleks dan menambah varian int4. Pelajari batas benchmark serta pengujian lokal."
lang: id
date: 2026-12-31
tags: ["MiniCPM","OpenBMB","AI Multimodal","Full Duplex","Model Lokal"]
cover: "/articles/minicpm-duplex-int4.webp"
coverAlt: "Ilustrasi insinyur memantau aliran suara dan video AI secara langsung pada dua layar."
relatedProjects: []
relatedArticles: ["gemini-live-duplex-selaan","gpt-63-astra-audio-video"]
links:
  - label: "Kartu model resmi OpenBMB"
    href: "https://huggingface.co/openbmb/MiniCPM-o-5_5"
  - label: "Riwayat bobot MiniCPM-o 5.5, 28–30 Desember 2026"
    href: "https://huggingface.co/openbmb/MiniCPM-o-5_5/commits/main"
  - label: "Panduan model OpenBMB"
    href: "https://openbmb.cn/docs/en/models/minicpm-o/minicpm-o-5.5"
draft: false
---

Asisten suara yang sedang menjelaskan sesuatu perlu menyadari ketika pengguna menyela atau kamera memperlihatkan perubahan. Jika sistem harus menunggu satu giliran selesai sebelum mendengar lagi, percakapan terasa kaku. OpenBMB menyediakan bobot MiniCPM-o 5.5 untuk interaksi audio dan video dua arah secara bersamaan. [Riwayat repositori model](https://huggingface.co/openbmb/MiniCPM-o-5_5/commits/main) mencatat penambahan int4 pada 30 Desember 2026, setelah repositori dibuat pada 28 Desember.

## Bagaimana aliran dibagi?

Menurut [kartu model resmi](https://huggingface.co/openbmb/MiniCPM-o-5_5), arsitektur memakai mixture of experts dengan sekitar 35 miliar parameter total dan 3 miliar aktif. Angka parameter aktif menggambarkan bagian yang dipakai dalam komputasi pada konfigurasi tersebut, bukan ukuran seluruh bobot yang harus disimpan. Model menggabungkan persepsi audio dan video, pembentukan suara, penalaran, serta pemanggilan alat dalam satu alur waktu melalui pembagian waktu komputasi.

Dupleks penuh memungkinkan masukan terus diproses ketika model berbicara atau menunggu hasil alat. Pengembang tetap perlu menentukan alat yang diizinkan dan kapan tindakan harus meminta persetujuan. [Panduan MiniCPM-o 5.5](https://openbmb.cn/docs/en/models/minicpm-o/minicpm-o-5.5) menyediakan jalur deployment untuk beberapa lingkungan inferensi.

## Membaca angka performa dengan hati-hati

OpenBMB melaporkan optimasi perangkat pada iPad M4 menurunkan penggunaan memori dari 42,4 GiB menjadi 7,58 GiB dan latensi keputusan per bingkai pada persentil ke-95 dari 2,28 detik menjadi 0,88 detik. Angka itu membandingkan konfigurasi dalam evaluasi pengembang model. Angka tersebut belum membuktikan latensi yang sama pada ponsel lain atau pada koneksi jaringan pengguna.

Varian int4 menggunakan representasi bobot berpresisi lebih rendah. Penghematan memori perlu dibaca bersama dukungan perangkat lunak dan mutu keluaran pada tugas yang dituju. Periksa format bobot serta mode interaksi yang didukung sebelum memilih konfigurasi.

[Ulasan selaan pada Gemini Live](/articles/gemini-live-duplex-selaan) memberi konteks untuk menguji pergantian giliran. [Pembahasan audio dan video GPT](/articles/gpt-63-astra-audio-video) juga membantu membedakan kemampuan menerima media dari hasil yang berguna bagi pengguna.

## Uji pada percakapan nyata

Mulai dengan rekaman contoh tanpa data pribadi. Uji pengguna menyela, kamera berubah, dan alat mengembalikan hasil terlambat. Catat waktu respons, kesalahan memahami instruksi, serta penggunaan memori pada perangkat target. Bandingkan versi bobot dengan skenario yang sama sebelum memasang model pada layanan pengguna. Pengujian itu membantu menentukan apakah keuntungan kompresi tetap menjaga pengalaman percakapan.
