---
title: "GPT-Live Bisa Melihat Video. Kapan Adegan Lama Terbawa?"
description: "GPT-Live-1.2 memproses video sembari berbicara. Periksa apakah jawaban ikut berubah ketika kamera berpindah ke objek lain."
lang: id
date: 2026-12-19
tags: ["GPT-Live","Video Langsung","OpenAI"]
cover: "/articles/gpt-live-video-konteks-berubah.webp"
coverAlt: "Seseorang menggunakan kamera ponsel untuk menunjukkan benda di meja kerja."
relatedProjects: []
relatedArticles: ["gemini-live-duplex-selaan","skydive-uji-koreksi-langsung"]
links:
  - label: "Pengumuman GPT-Live-1.2"
    href: "https://openai.com/id-ID/index/introducing-gpt-live-1-2/"
  - label: "Pengumuman dan evaluasi OpenAI"
    href: "https://community.openai.com/t/introducing-gpt-live-1-2-with-full-duplex-video/1439661"
draft: false
---

Saat seseorang menunjukkan dua benda secara bergantian ke kamera, panduan yang benar untuk benda pertama bisa salah jika masih dibacakan setelah kamera berpindah. Pada 18 Desember 2026, [OpenAI memperkenalkan GPT-Live-1.2 dengan video full-duplex](https://openai.com/id-ID/index/introducing-gpt-live-1-2/). Model dapat melanjutkan pemrosesan audio dan video ketika sedang berbicara. Dalam [pengumuman pengembangnya](https://community.openai.com/t/introducing-gpt-live-1-2-with-full-duplex-video/1439661), OpenAI melaporkan model meraih skor tertinggi atau berbagi posisi tertinggi pada **empat dari lima benchmark video** dalam evaluasi peluncuran. Angka itu menghitung posisi pada benchmark yang dilaporkan. Ia tidak memberi tingkat ketepatan untuk kondisi kamera tertentu.

## Pisahkan kemampuan melihat dari kemampuan berpindah konteks

Siapkan dua benda kerja dengan ciri yang mudah dibedakan, seperti buku merah dan kotak biru. Tanyakan apa yang terlihat lalu pindahkan kamera saat asisten masih menjawab. Catat kapan objek lama meninggalkan bingkai dan kapan respons pertama kali menyebut objek baru. Ulangi dengan perubahan yang lebih halus dan kondisi pencahayaan berbeda. Jika kamera tertutup sejenak, periksa apakah model menjelaskan keterbatasan penglihatan sebelum meneruskan jawaban.

[Ulasan tentang selaan pada AI suara](/articles/gemini-live-duplex-selaan) menjelaskan bagaimana koreksi lisan bisa mengubah arah percakapan. Untuk video, pisahkan pengujian ketika pengguna menyebutkan objek baru dari pengujian ketika hanya tampilan yang berubah. Cara itu memberi petunjuk apakah pembaruan jawaban bergantung pada arahan lisan atau perubahan visual yang terlihat.

## Ukur seberapa mudah pengguna memeriksa jawaban

Saat mencoba panduan visual, minta asisten menyebut objek yang sedang dirujuk sebelum memberi langkah berikutnya. Ini membantu pengguna memeriksa apakah jawaban masih terikat pada adegan lama. [Contoh koreksi langsung pada Skydive](/articles/skydive-uji-koreksi-langsung) memberi konteks tentang nilai pemeriksaan saat keadaan berubah. Di sini, hasilnya dapat dinilai dari berapa kali pengguna harus mengulang konteks visual dan apakah panduan kembali relevan setelah koreksi. Mulai dari tugas sederhana dan gunakan kondisi kamera yang menyerupai pemakaian sehari-hari.
