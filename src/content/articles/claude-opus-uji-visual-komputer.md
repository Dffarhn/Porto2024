---
title: "Claude Opus 5.6 Bisa Menyusun Puzzle di Layar?"
description: "Uji visual Claude Opus 5.6 memperlihatkan kemampuan memakai antarmuka komputer. Pelajari hasil dan batasnya sebelum menguji agen."
lang: id
date: 2026-12-27
tags: ["Claude Opus 5.6","AI","Computer Use","Evaluasi Visual"]
cover: "/articles/claude-opus-uji-visual-komputer.webp"
coverAlt: "Ilustrasi dua desainer meninjau puzzle spasial dan model tiga dimensi pada layar komputer."
relatedProjects: []
relatedArticles: ["claude-56-benchmark-effort","claude-design-ekspor-satu-halaman"]
links:
  - label: "Evaluasi visual dalam pengumuman Anthropic, 21 Desember 2026"
    href: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
draft: false
---

Agen yang mengoperasikan antarmuka lewat layar harus mengenali objek, memilih tindakan, lalu memeriksa perubahan tampilan. Ketika posisi objek berubah, satu klik yang keliru dapat membuat langkah berikutnya salah. [Anthropic pada 21 Desember 2026](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) melaporkan percobaan Claude Opus 5.6 dan Opus 5.5 menggunakan komputer untuk menyusun puzzle tanpa melihat gambar panduan.

## Lima percobaan memberi konteks

Dalam perbandingan yang diterbitkan Anthropic, Opus 5.6 menyelesaikan puzzle pada lima dari lima percobaan dalam 13–17 menit. Opus 5.5 tidak menyelesaikan satu pun pada batas waktu yang sama. Model memakai penunjuk dan klik untuk mengatur kepingan. Penyebut lima merujuk pada jumlah percobaan tiap model dalam contoh tersebut, sehingga hasilnya belum cukup untuk memperkirakan tingkat keberhasilan pada semua aplikasi.

Anthropic juga mendemonstrasikan pembuatan animasi jembatan di Blender melalui tetikus dan papan ketik. Dua contoh itu memperlihatkan rangkaian tindakan visual yang berbeda. Keduanya berasal dari laporan pembuat model; pembaca masih perlu menguji tugas dan antarmuka sendiri untuk menilai kegunaan di lingkungan kerja.

## Periksa keadaan layar setiap langkah

Dalam pengujian agen antarmuka, pilih tugas yang hasil akhirnya dapat diperiksa manusia. Catat keadaan awal, tindakan, perubahan layar, dan kriteria selesai. Misalnya pada aplikasi desain, periksa apakah objek yang dipindahkan berada di halaman yang benar dan apakah perubahan tersimpan. Jika dialog baru muncul, hentikan alur otomatis sampai agen atau peninjau memahami pilihan yang tersedia.

[Ulasan ekspor Claude Design](/articles/claude-design-ekspor-satu-halaman) menunjukkan pentingnya memeriksa hasil yang dapat dibuka kembali. Untuk tugas visual, tangkapan layar akhir dapat membantu peninjau menemukan elemen yang tertinggal. Simpan juga kegagalan dan waktu yang dibutuhkan agar tim dapat membedakan hasil yang selesai dari pekerjaan yang masih perlu diperbaiki.

## Uji dengan batas yang sesuai

[Artikel tentang konfigurasi evaluasi Claude](/articles/claude-56-benchmark-effort) membahas pengaruh pengaturan dan batas waktu. Gunakan versi antarmuka, tugas, serta anggaran waktu yang sama ketika membandingkan model. Tambahkan variasi ukuran layar dan dialog untuk melihat kapan alur membutuhkan bantuan manusia.

Mulai dari lingkungan uji tanpa perubahan permanen. Perluas penggunaan setelah peninjau bisa memeriksa hasil dan mengetahui kapan agen harus berhenti untuk meminta persetujuan.
