---
title: "Kenapa AI Suara Sering Salah Membaca Selaan?"
description: "Gemini Live Duplex 1 meraih 88,4% di benchmark interaksi. Lihat apa yang diukur dan cara menilai selaan pada percakapan nyata."
lang: id
date: 2026-12-17
tags: ["Gemini Live Duplex","AI Suara","Full Duplex"]
cover: "/articles/gemini-live-duplex-selaan.webp"
coverAlt: "Dua orang berbicara di dekat layar dengan gelombang audio bertumpuk."
relatedProjects: []
relatedArticles: ["gemini-4-live-terjemahan-waktu-nyata","gemini-transcribe-1-uji-kelengkapan"]
links:
  - label: "Pengumuman Gemini Live Duplex 1"
    href: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/"
draft: false
---

Ucapan singkat seperti “iya” bisa berarti pengguna mengikuti penjelasan. Kalimat “sebentar, maksud saya yang tadi” justru meminta asisten berhenti dan mengubah arah. Saat percakapan berlangsung cepat, asisten suara perlu mengenali keduanya sambil mengabaikan percakapan yang terjadi di sekitar pengguna.

Pada 16 Desember 2026, [Google mengumumkan Gemini Live 1 dan Gemini Live Duplex 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/). Model Duplex dirancang untuk menerima audio dan video sambil berbicara. Google menyebut model itu terutama dioptimalkan untuk bahasa Inggris. Pada saat pengumuman, Google melaporkan nilai rata-rata **88,4% pada empat tugas Full-Duplex-Bench v1.5**. Tugas tersebut mencakup selaan pengguna, isyarat bahwa pengguna sedang menyimak, ucapan latar, dan percakapan sampingan.

## Lihat jenis kesalahan di balik satu skor

Nilai rata-rata menggabungkan empat kategori. Pengembang aplikasi yang membutuhkan koreksi langsung perlu melihat kategori yang paling memengaruhi tugasnya. Asisten bisa menangani suara latar dengan baik dan tetap keliru melanjutkan jawaban ketika pengguna memberi koreksi. Saat menyusun uji, pisahkan apakah model berhenti pada waktunya dari apakah ia mengikuti arahan baru setelah berhenti.

[Uji kelengkapan Gemini Transcribe 1](/articles/gemini-transcribe-1-uji-kelengkapan) memberi contoh cara mengelompokkan bagian audio yang terlewat. Pada percakapan dua arah, tambahkan penanda tentang siapa yang berbicara dan apa yang diharapkan terjadi setelahnya. Kalimat yang terdengar lengkap dalam transkripsi masih bisa ditafsirkan keliru sebagai arahan.

## Uji dengan bahasa dan suasana yang akan dipakai

Rekam skenario dengan persetujuan pembicara atau gunakan audio latihan. Ulangi tugas di ruangan tenang dan dalam suasana ramai, lalu pisahkan isyarat menyimak dari koreksi yang membutuhkan aksi. [Pembahasan Gemini 4 Live untuk percakapan multibahasa](/articles/gemini-4-live-terjemahan-waktu-nyata) memberi konteks tentang pentingnya kondisi bahasa. Jika alur ditujukan untuk pengguna Indonesia, ukur kemampuan mengikuti koreksi dalam bahasa Indonesia secara tersendiri sebelum memakai angka benchmark sebagai dasar keputusan.

Jika uji menunjukkan banyak isyarat singkat dianggap sebagai perintah berhenti, fokuskan penyesuaian pada momen tersebut dan ulangi skenario yang sama.
