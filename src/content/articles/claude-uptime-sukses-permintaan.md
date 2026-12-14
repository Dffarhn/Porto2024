---
title: "Claude Mengubah Cara Mengukur Uptime"
description: "Anthropic kini menampilkan keberhasilan permintaan per lima menit. Pahami apa yang dihitung dan bagaimana membacanya bersama data aplikasi."
lang: id
date: 2026-12-14
tags: ["Anthropic","Claude API","Uptime","Observabilitas"]
cover: "/articles/claude-uptime-sukses-permintaan.webp"
coverAlt: "Tim operasi meninjau grafik reliabilitas pada layar besar."
relatedProjects: []
relatedArticles: ["claude-async-tools-status-pekerjaan","imuii-deployment-observability"]
links:
  - label: "Catatan resmi Anthropic 11 Desember"
    href: "https://claude.com/changelog/status-page-uptime-from-requests"
draft: false
---

Pada 11 Desember 2026, [Anthropic mengumumkan perubahan cara menampilkan uptime Claude](https://claude.com/changelog/status-page-uptime-from-requests). Pengukuran baru memakai proporsi permintaan yang berhasil pada setiap jendela lima menit. Anthropic melaporkannya terpisah untuk kelas model Claude API, claude.ai, dan Claude Code. Ukuran berbasis insiden tetap tersedia dan perusahaan menyatakan SLA pelanggan tidak berubah.

## Periksa apa yang masuk dalam penghitungan

Menurut dokumentasi rilis, kesalahan server termasuk 529 dihitung sebagai kegagalan. Kesalahan 4xx termasuk 429 dikecualikan. Bagi tim aplikasi, 429 tetap penting secara operasional karena pengguna dapat tertahan ketika batas permintaan tercapai meskipun peristiwa itu tidak tercakup dalam angka publik tersebut. Catat secara terpisah kesalahan penyedia, pembatasan permintaan, dan permintaan yang dibatalkan pengguna.

Contohnya, jika sebuah aplikasi mengirim ulang permintaan yang sempat gagal dan akhirnya selesai, ada dua kejadian pada tingkat permintaan dan satu hasil akhir pada tingkat pekerjaan. Menyimpan kedua angka membantu tim menilai pengalaman pemakai dan jumlah upaya yang digunakan.

## Cocokkan waktu dan jenis layanan

Saat meninjau laporan, pilih rentang waktu yang sama dan kelas model yang benar. Pisahkan permintaan lambat dari permintaan gagal ketika keduanya mengganggu pengalaman dengan cara berbeda. [Pembahasan observabilitas deployment IMUII](/articles/imuii-deployment-observability) mengangkat kebutuhan menghubungkan metrik dengan log. Pada integrasi AI, hubungan itu membantu menemukan langkah aplikasi yang terganggu ketika grafik publik berubah.

## Ukur keberhasilan pekerjaan pengguna

Alur dengan [pekerjaan yang masih berjalan lewat Claude Async Tools](/articles/claude-async-tools-status-pekerjaan) dapat melibatkan lebih dari satu permintaan. Sebuah permintaan yang dinyatakan berhasil belum menjawab apakah semua tahap sampai ke pengguna. Tambahkan ukuran seperti rasio tugas selesai dan waktu sampai hasil bisa dipakai. Dengan dashboard publik dan catatan aplikasi, tim dapat membaca kondisi penyedia sekaligus menguji bagian alur yang menjadi tanggung jawabnya.

Pada tinjauan mingguan, ambil satu kejadian ketika pengguna harus menunggu atau mengulang. Cocokkan jam, kelas model, dan status permintaan, lalu catat mana yang didukung bukti. Pemeriksaan itu menjaga agar kesimpulan mengikuti data yang tersedia.
