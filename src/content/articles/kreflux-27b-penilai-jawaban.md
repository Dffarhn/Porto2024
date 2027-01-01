---
title: "Penilai AI Lambat? Kreflux Uji Skor Sekali Jalan"
description: "Kreflux-Reward-27B menilai jawaban dalam satu lintasan model. Simak hasil RewardBench 2 dan pertukaran antara skor dan kecepatan."
lang: id
date: 2027-01-01
tags: ["AI", "Reward Model", "Evaluasi LLM", "RewardBench", "Qwen"]
cover: "/articles/kreflux-27b-penilai-jawaban.webp"
coverAlt: "Ilustrasi dua peneliti membandingkan kartu jawaban dan indikator skor pada layar."
relatedProjects: []
relatedArticles: ["claude-56-benchmark-effort", "gpt-ada-latih-model-uji-hasil"]
links:
  - label: "Kreflux AI, laporan model dan evaluasi 30 Desember 2026"
    href: "https://huggingface.co/blog/Kreflux/kreflux-reward-27b"
  - label: "Kartu model Kreflux-Reward-27B"
    href: "https://huggingface.co/Kreflux-AI/Kreflux-Reward-27B"
draft: false
---

Ketika aplikasi menghasilkan beberapa jawaban AI untuk satu pertanyaan, memilih jawaban terbaik juga membutuhkan komputasi. Penilai berbasis model generatif dapat menulis penjelasan sebelum memberi putusan. Pada volume besar, waktu dan biaya penilaian itu perlu masuk perhitungan sistem.

Pada 30 Desember 2026, [Kreflux AI memublikasikan laporan Kreflux-Reward-27B](https://huggingface.co/blog/Kreflux/kreflux-reward-27b). Model berbasis Qwen3.5-27B ini dirancang memberi skor skalar atas pasangan pertanyaan dan jawaban melalui satu lintasan maju tanpa menghasilkan token penjelasan.

## Dari teks menjadi satu skor

Menurut laporan pengembang, encoder visi dilepas dan sebuah kepala klasifikasi memetakan representasi token terakhir yang bukan padding menjadi satu angka. Pelatihan menggunakan pasangan jawaban yang telah diberi peringkat manusia. Selisih skor antara jawaban pilihan dan jawaban pembanding membantu model belajar preferensi.

Skor tersebut bersifat relatif terhadap pertanyaan. Angka yang lebih tinggi untuk satu jawaban tidak otomatis berarti jawabannya lebih baik daripada jawaban untuk pertanyaan lain. Sistem yang memilih beberapa kandidat untuk pertanyaan yang sama perlu mempertahankan konteks itu saat membandingkan skor.

## Apa harga peningkatan skornya?

Dalam evaluasi pengembang pada RewardBench 2, varian 27B mencapai skor keseluruhan 79,33 dibanding 75,21 pada varian 9B. Pengujian mencakup 1.865 pertanyaan dan 8.977 jawaban kandidat. Pada satu NVIDIA A100 dengan BF16, pengembang melaporkan 9,75 jawaban per detik untuk 27B dan 26,66 untuk 9B. Angka ini berlaku pada konfigurasi pengujian mereka dan belum menunjukkan kecepatan pada perangkat lain.

Skor agregat juga menyembunyikan perbedaan antarkategori. Pada kategori instruksi presisi, laporan mencatat 47,50 untuk 27B. Tim yang mengandalkan kepatuhan terhadap format perlu menguji instruksi spesifik mereka sendiri sebelum memilih model.

[Ulasan pengukuran effort Claude](/articles/claude-56-benchmark-effort) memberi konteks tentang pengaturan evaluasi. [Pembahasan uji hasil GPT Ada](/articles/gpt-ada-latih-model-uji-hasil) juga mengingatkan perlunya memeriksa hasil pada tugas sasaran.

## Menguji untuk kebutuhan sendiri

Siapkan pasangan jawaban berbahasa Indonesia yang dinilai manusia, termasuk jawaban lancar yang memuat kesalahan fakta. Bandingkan pilihan model dengan penilai manusia dan catat waktu serta biaya per kandidat. Pisahkan contoh untuk penyetelan dari contoh evaluasi akhir. Bila kesalahan berisiko tinggi, pertahankan pemeriksaan manusia. Hasil uji lokal membantu menentukan apakah tambahan kualitas peringkat sepadan dengan penurunan kapasitas penilaian.
