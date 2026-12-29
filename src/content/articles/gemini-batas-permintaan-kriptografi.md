---
title: "Riset Sandi Tertolak? Google Membatasi Gemini"
description: "Google mengumumkan pembatasan penggunaan Gemini untuk kriptanalisis tertentu. Kenali cakupan dan batas dampaknya bagi pengembang."
lang: id
date: 2026-12-29
tags: ["Gemini", "Google DeepMind", "Keamanan AI", "Kriptografi"]
cover: "/articles/gemini-batas-permintaan-kriptografi.webp"
coverAlt: "Ilustrasi pengembang meninjau jawaban asisten AI di laptop dengan motif sirkuit dan gembok."
relatedProjects: []
relatedArticles: ["openai-aws-ai-siber-bedrock", "anthropic-model-7-penilaian-risiko"]
links:
  - label: "Pengumuman Google DeepMind, 27 Desember 2026"
    href: "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/"
draft: false
---

Pengembang yang meminta bantuan AI untuk pekerjaan keamanan perlu mengetahui mengapa suatu permintaan ditolak. Pada 27 Desember 2026, [Google DeepMind mengumumkan pembatasan khusus untuk Gemini](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/) terkait penggunaan untuk memecahkan skema kriptografi yang banyak dipakai. Google menyatakan peluncuran pembatasan telah dimulai pada dua model yang disebut dalam pengumuman, Carbon dan Neon.

## Apa cakupan perubahan?

Google menyebut akan memperjelas kebijakan penggunaan terlarang untuk pemakaian model yang menurunkan keamanan kriptografi luas. Pengumuman membedakan pembatasan tersebut dari bantuan defensif yang masih didukung, termasuk peninjauan keamanan perangkat lunak dan migrasi kode ke kriptografi pascakuantum. Google juga menyatakan pembelajaran dan kajian algoritma dalam konteks buku teks tetap didukung.

Jumlah dua model di atas menunjukkan nama model yang disebut dalam pengumuman 27 Desember. Angka itu tidak mengukur persentase permintaan yang ditolak. Google mengakui pembatas berbasis AI dapat menghasilkan penolakan yang tidak diperlukan dan menyatakan akan terus menyempurnakannya. Pengumuman tersebut belum memberikan angka tingkat penolakan keliru.

## Mengapa penolakan perlu dibaca bersama konteks?

Dalam alur pengembangan, hasil model dipengaruhi tujuan permintaan dan konteks pekerjaan. Tim yang menilai mutu asisten dapat mencatat jenis tugas, versi model, dan apakah hasil membantu menyelesaikan pekerjaan yang sah. Catatan ini membantu membedakan tugas yang berhasil, penolakan yang sesuai kebijakan, dan penolakan yang memerlukan peninjauan manusia.

[Ulasan penilaian risiko Anthropic](/articles/anthropic-model-7-penilaian-risiko) memberi contoh pentingnya membaca kategori risiko bersama dasar penilaiannya. [Pembahasan bantuan keamanan dalam alur cloud](/articles/openai-aws-ai-siber-bedrock) memberi konteks penggunaan AI dalam pekerjaan defensif. Kedua tulisan tersebut membantu menempatkan pengumuman Google sebagai kebijakan penyedia yang perlu dinilai pada tugas nyata.

## Langkah praktis untuk tim

Gunakan contoh pekerjaan defensif yang diizinkan, seperti meninjau pemakaian pustaka kriptografi standar dalam aplikasi sendiri. Simpan hasil dan versi model, lalu minta peninjau manusia memeriksa apakah saran sesuai dokumentasi resmi. Bila model menolak, catat konteks dan gunakan jalur dukungan penyedia jika perlu. Jangan memasukkan rahasia atau kunci ke percakapan. Evaluasi berkala membantu tim menjaga proses peninjauan tetap berjalan ketika kebijakan model berubah.
