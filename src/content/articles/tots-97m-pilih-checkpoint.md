---
title: "Model AI Mengecil, Kapan Checkpoint Dipilih?"
description: "Eksperimen Tots-97M membandingkan loss validasi dan benchmark selama pelatihan. Simak cara memilih checkpoint model kecil."
lang: id
date: 2027-01-02
tags: ["AI", "Model Bahasa Kecil", "Pelatihan AI", "Checkpoint", "Evaluasi LLM"]
cover: "/articles/tots-97m-pilih-checkpoint.webp"
coverAlt: "Ilustrasi dua peneliti memeriksa kurva pelatihan model pada komputer desktop."
relatedProjects: []
relatedArticles: ["gpt-ada-latih-model-uji-hasil", "llama-cpp-cache-disk-moe"]
links:
  - label: "Laporan pelatihan Tots-97M, 2 Januari 2027"
    href: "https://huggingface.co/blog/TOTS-SLM/tots-97m-from-scratch"
  - label: "Kartu model Tots-97M-Base"
    href: "https://huggingface.co/TOTS-SLM/Tots-97M-Base"
draft: false
---

Saat melatih model bahasa kecil, checkpoint terakhir belum tentu paling cocok untuk tugas yang dituju. Memilih hanya berdasarkan satu angka loss juga dapat melewatkan perubahan kemampuan pada soal penalaran atau pemahaman bacaan. Eksperimen Tots-97M memberi contoh cara membaca dua jenis evaluasi tersebut.

Dalam [laporan penulis pada 2 Januari 2027](https://huggingface.co/blog/TOTS-SLM/tots-97m-from-scratch), tim melatih model decoder Transformer dari awal pada satu NVIDIA DGX Spark. Model memiliki sekitar 97 juta parameter, sepuluh lapisan, dan jendela konteks 2.048 token. Angka parameter menjelaskan ukuran arsitektur, sementara jendela konteks membatasi panjang masukan yang dipakai dalam rancangan pelatihan mereka.

## Bagaimana data dan model disiapkan?

Penulis menggabungkan materi Cosmopedia dan dokumen berbahasa Inggris dari Ultra-FineWeb. Mereka membagi dokumen menjadi 95% untuk pelatihan dan 5% untuk validasi, dengan pengacakan berbenih tetap. Pemisahan pada tingkat dokumen membantu mencegah satu dokumen masuk ke kedua bagian.

Model mempelajari prediksi token berikutnya. Penulis juga menghubungkan implementasi evaluasi mereka ke Language Model Evaluation Harness untuk menguji tugas terpisah. Loss validasi membantu memantau prediksi pada data yang dipisahkan, sementara hasil tugas memberi informasi tambahan tentang kegunaan model.

## Mengapa checkpoint terbaik bisa berbeda?

Tabel pelatihan mencatat loss validasi 2,6784 pada epoch ketujuh dan 2,6628 pada epoch kedelapan. Penulis melaporkan hasil benchmark tampak terbaik pada checkpoint ketujuh dan memilih checkpoint itu untuk pengajuan. Perbedaan ini menunjukkan alasan untuk memeriksa metrik tugas ketika menentukan versi yang akan dipakai.

Hasil tersebut berasal dari satu eksperimen dengan korpus dan perangkat tertentu. Laporan belum membuktikan kualitas percakapan bahasa Indonesia atau keunggulan terhadap semua model kecil. Loss antarmodel dengan tokenizer berbeda juga tidak dapat dibandingkan begitu saja.

[Ulasan pelatihan dan pengujian hasil GPT Ada](/articles/gpt-ada-latih-model-uji-hasil) memberi konteks pemilihan pengujian yang sesuai tujuan. [Pembahasan cache MoE llama.cpp](/articles/llama-cpp-cache-disk-moe) membahas kebutuhan memori ketika model dijalankan; pertimbangan perangkat tetap penting setelah checkpoint dipilih.

## Pilih berdasarkan tugas

Simpan checkpoint pada beberapa tahap, pantau loss validasi, dan jalankan kumpulan soal terpisah dengan pengaturan yang konsisten. Untuk penggunaan lokal, tambahkan pengukuran waktu respons pada perangkat target. Pilih versi berdasarkan kemampuan yang diperlukan, lalu simpan hasil evaluasinya agar keputusan dapat diperiksa kembali.
