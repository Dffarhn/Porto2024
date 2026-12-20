---
title: "Gemini Decision 2 Memberi Skor. Kapan Perlu Ditinjau?"
description: "Gemini Decision 2 mencatat 79 pada Decision Index. Pelajari cara memilih ambang skor untuk kasus yang perlu tinjauan manusia."
lang: id
date: 2026-12-20
tags: ["Gemini Decision","Evaluasi AI","Kalibrasi"]
cover: "/articles/gemini-decision-skor-keputusan.webp"
coverAlt: "Dua insinyur membandingkan hasil penilaian di layar."
relatedProjects: []
relatedArticles: ["claude-auto-router-biaya-kualitas","anthropic-index-perubahan-sampel"]
links:
  - label: "Pengumuman Google DeepMind"
    href: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/"
draft: false
---

Sebuah sistem memberikan skor tinggi untuk salah satu pilihan. Pengguna masih perlu tahu kapan skor itu cukup kuat untuk dipakai dan kapan kasus perlu diperiksa. Pada 15 Desember 2026, [Google DeepMind merilis Gemini Decision 2](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/), model yang mengembalikan skor probabilitas untuk pilihan tetap dan mendukung masukan seperti teks, gambar, audio, video, dan PDF. Pada pengumuman tersebut Google melaporkan skor **79 pada Artificial Analysis Decision Index**, naik **13 poin**. Nilai itu adalah skor indeks dalam evaluasi yang dirujuk Google dan tidak mengukur ketepatan pada tugas pembaca.

## Tentukan arti skor pada tugas sendiri

Mulai dari pertanyaan dengan kriteria yang jelas. Dalam contoh peninjauan dokumen, tanyakan apakah sebuah bagian wajib terlihat pada berkas. Gunakan label acuan yang dapat diperiksa dan sertakan berkas yang buram atau tidak lengkap. Kelompokkan keluaran menurut rentang skor, lalu lihat seberapa sering pilihan dengan skor tinggi benar pada tugas tersebut. Jika tingkat kecocokannya berbeda jauh dari besarnya skor yang diberikan, periksa kembali bagaimana skor akan digunakan.

[Ulasan tentang menguji pilihan model dan biaya](/articles/claude-auto-router-biaya-kualitas) menjelaskan manfaat pembanding pada pekerjaan yang dikenal. Untuk model keputusan, gunakan pembanding yang serupa sebelum memilih ambang. Sertakan jumlah dokumen per kelompok supaya hasil dari sedikit contoh tidak menerima bobot berlebihan.

## Nilai beban ketika kasus dialihkan

Buat satu aturan tinjauan untuk kasus yang belum cukup jelas. Pada data uji, catat berapa kasus yang ditindaklanjuti otomatis, berapa yang dialihkan, dan berapa keputusan keliru yang terlewat dari tinjauan. [Pembahasan perubahan metode pada Anthropic Economic Index](/articles/anthropic-index-perubahan-sampel) memberi alasan untuk mempertahankan definisi dan kelompok pembanding saat membaca tren. Terapkan prinsip yang sama ketika membandingkan dua versi model atau ambang.

Jika tim hanya sempat memeriksa sebagian kecil kasus, pilih ambang menggunakan data yang mencerminkan alur nyata. Laporkan ukuran evaluasi dan berapa banyak pekerjaan yang berpindah ke manusia. Dengan demikian, keputusan penggunaan didasarkan pada akurasi dan beban tinjauan yang benar-benar bisa diperiksa.
