---
title: "Animasi AI Lolos Uji Kode? Inkling Uji Detail Gerak"
description: "Eksperimen Inkling-2-Mini menguji shader animasi dengan checklist dan perbandingan visual. Lihat hasil dan batas evaluasinya."
lang: id
date: 2027-01-02
tags: ["AI", "Inkling-2-Mini", "Reinforcement Learning", "Shader", "Evaluasi Model"]
cover: "/articles/inkling-shader-penilaian-animasi.webp"
coverAlt: "Ilustrasi peneliti memeriksa animasi ombak dan kode pada layar komputer."
relatedProjects: []
relatedArticles: ["kreflux-27b-penilai-jawaban", "gpt-ada-aset-gim-bisa-diedit"]
links:
  - label: "Laporan eksperimen Harness Hub, 1 Januari 2027"
    href: "https://huggingface.co/blog/harness-hub/inkling-2-mini-shaders"
draft: false
---

Kode animasi yang berhasil dijalankan belum tentu menggambar gerakan yang diminta. Sebuah ombak bisa bergerak di layar tanpa pernah mencapai pantai. Masalah itu mendorong peneliti melatih Inkling-2-Mini agar menghasilkan shader yang memenuhi detail adegan, sekaligus menguji bagaimana kualitas gerakan dinilai.

Dalam [laporan eksperimen 1 Januari 2027](https://huggingface.co/blog/harness-hub/inkling-2-mini-shaders), tim Harness Hub menjelaskan penggunaan pembelajaran penguatan untuk menghasilkan program GLSL dari deskripsi adegan. Shader menentukan warna piksel berdasarkan posisi dan waktu. Program kemudian dirender menjadi rangkaian bingkai animasi.

## Mengapa lulus eksekusi belum cukup?

Pada tahap awal, tim memberi imbalan ketika kode dapat dikompilasi, dirender, dan melewati pemeriksaan dasar. Cara ini membantu mengurangi kegagalan teknis. Namun, jika beberapa percobaan memperoleh skor sama, metode pelatihan kesulitan membedakan hasil yang lebih mendekati permintaan.

Tim kemudian menggabungkan daftar pemeriksaan detail dengan perbandingan berdampingan antaranimasi. Dalam uji mereka, model dasar menghasilkan kode yang berjalan pada 54% percobaan dan memenuhi semua pemeriksaan pada 34%. Versi yang memakai kombinasi penilaian mencapai 96% dan 62%. Angka tersebut berasal dari 300 percobaan pada 75 adegan uji, masing-masing empat percobaan per adegan.

## Apa batas hasilnya?

Pengembang melaporkan versi dengan daftar pemeriksaan saja mencapai 98% kode berjalan dan 56% lulus semua pemeriksaan. Kedua pelatihan berbeda dalam durasi dan ukuran batch sehingga selisih hasil tidak seluruhnya dapat dikaitkan dengan perbandingan visual. Tim juga mengeluarkan pemeriksaan arah putaran dari hasil utama setelah menemukan penilai sering keliru membedakan arah.

[Ulasan penilaian jawaban Kreflux](/articles/kreflux-27b-penilai-jawaban) memberi konteks tentang cara membaca skor model penilai. [Pembahasan aset gim GPT Ada](/articles/gpt-ada-aset-gim-bisa-diedit) membantu melihat pentingnya hasil yang dapat dipakai dalam alur produksi.

## Cara menguji animasi buatan AI

Pisahkan uji apakah program berjalan dari pemeriksaan apakah gerak, urutan, dan posisi objek sesuai deskripsi. Gunakan contoh yang hasil benarnya sudah diketahui untuk memeriksa penilai otomatis. Jika dua klip dibandingkan, tukar urutan tampilannya untuk mendeteksi kecenderungan memilih posisi pertama.

Sebelum memakai hasil pada proyek kreatif, tinjau klip akhir bersama manusia. Skor pada adegan sederhana dalam eksperimen ini belum menunjukkan kemampuan yang sama untuk seluruh animasi produksi.
