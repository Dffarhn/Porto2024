---
title: "100 Agen AI Lebih Cepat. Bagaimana dengan Tokennya?"
description: "Studi Anthropic membandingkan 10 dan 100 agen. Pelajari bagaimana waktu dan token berubah saat target skor pengujian berbeda."
lang: id
date: 2026-12-18
tags: ["Anthropic","AI Agent","Evaluasi AI"]
cover: "/articles/anthropic-tim-agen-waktu-token.webp"
coverAlt: "Dua insinyur membandingkan garis waktu pekerjaan paralel pada monitor."
relatedProjects: []
relatedArticles: ["openai-enterprise-token-hasil-kerja","claude-tracing-advisor-compaction"]
links:
  - label: "Laporan Anthropic Institute"
    href: "https://www.anthropic.com/institute/scaling-agents"
draft: false
---

Menambah agen AI bisa memperpendek waktu tunggu. Pertanyaan berikutnya adalah berapa banyak pekerjaan tambahan yang dilakukan untuk mencapai hasil itu. [Laporan Anthropic Institute yang terbit 15 Desember 2026](https://www.anthropic.com/institute/scaling-agents) membandingkan beberapa ukuran tim dalam 14 pengujian internal dengan Claude Fable 5.2. Tim diberi total jam agen yang sama dengan membiarkan tim kecil bekerja lebih lama. Laporan tersebut tidak mencantumkan tanggal pelaksanaan masing-masing uji.

## Waktu dan token berubah ketika targetnya berbeda

Pada rata-rata 14 uji, tim 100 agen mencapai **50% dari skor akhir tim 100 agen sekitar empat kali lebih cepat** daripada tim 10 agen. Pada ambang itu, tim besar memakai sekitar **2,5 kali token keluaran**. Untuk mencapai **95% dari skor akhir yang sama**, tim besar sekitar **10 kali lebih cepat** dengan sekitar **1,14 kali token keluaran**. Skor yang dibandingkan adalah skor tugas dalam studi tersebut. Angka itu tidak langsung mengukur biaya langganan atau waktu yang dipakai manusia untuk meninjau pekerjaan.

Anthropic mengajukan kemungkinan bahwa sebagian waktu awal dipakai untuk memahami dan membagi tugas. Jika pekerjaan bergantung pada satu langkah bersama, menambah agen pada tahap itu mungkin belum banyak membantu. Saat bagian pekerjaan bisa dibagi, perbandingan dapat berubah. Dua ambang dalam laporan menunjukkan mengapa angka percepatan perlu disertai definisi kemajuan yang dipakai.

## Bandingkan sampai hasil yang bisa diterima tim

Untuk menguji pendekatan serupa, pilih pekerjaan yang bisa diperiksa tanpa melihat jumlah agen, misalnya menata dokumentasi dengan daftar rujukan yang sudah ditentukan. Tentukan kriteria penerimaan, lalu bandingkan waktu hingga dokumen lolos dan jumlah token yang dipakai. Masukkan waktu menyatukan perubahan yang bertabrakan. [Ulasan metrik token enterprise](/articles/openai-enterprise-token-hasil-kerja) menjelaskan pentingnya penyebut, sementara [pembahasan tracing Claude](/articles/claude-tracing-advisor-compaction) memberi konteks tentang tempat rincian penggunaan muncul.

Jika tenggat dekat, waktu sampai hasil layak pakai bisa lebih penting daripada token tambahan. Jika pekerjaan berjalan rutin, hitung juga biaya dan beban tinjauan. Perbandingan pada ambang penerimaan yang sama membantu tim menentukan kapan paralelisme layak ditambah.
