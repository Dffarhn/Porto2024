---
title: "Deploy IMUII Hijau. Bisakah Pengguna Menyelesaikan Tugas?"
description: "Gunakan uji singkat atas alur pengguna untuk memeriksa hasil deployment IMUII ketika proses rilis berstatus sukses."
lang: id
date: 2026-12-22
tags: ["IMUII","Deployment","Smoke Test"]
cover: "/articles/imuii-deploy-hijau-uji-alur.webp"
coverAlt: "Operator perangkat lunak membandingkan status rilis dan alur pengguna di laptop."
relatedProjects: ["imuii"]
relatedArticles: ["imuii-deployment-observability","imuii-log-lintas-deployment"]
links:
  - label: "Proyek IMUII"
    href: "https://www.daffaraihan.my.id/projects/imuii"
draft: false
---

Notifikasi deployment menyatakan sukses dan halaman depan bisa dibuka. Pengguna lalu mengisi formulir tetapi tidak menerima konfirmasi. Tim yang hanya melihat status rilis mungkin baru mengetahui gangguan setelah pengguna melaporkannya. Pemeriksaan singkat setelah deployment bisa menutup celah antara keberhasilan proses rilis dan fungsi yang dipakai pengguna.

[IMUII](/projects/imuii) mendokumentasikan otomatisasi CI/CD, monitoring, dan log produksi. Contoh berikut menggambarkan cara operator menambahkan pemeriksaan alur di sekitar proses itu. Repo tidak mendokumentasikan bahwa IMUII otomatis menjalankan skenario formulir berikut.

## Pilih satu hasil yang bisa diamati

Dalam **simulasi**, tiga pemeriksaan dilakukan setelah pergantian rilis. Halaman publik terbuka dan formulir dapat dikirim, tetapi konfirmasi yang diharapkan tidak muncul. Hasilnya dua dari tiga pemeriksaan memenuhi syarat. Asumsinya, formulir adalah alur contoh yang mempunyai lingkungan atau akun uji, dan setiap langkah mempunyai hasil yang bisa diperiksa. Jika konfirmasi dibutuhkan agar pengguna tahu permintaan diterima, alur tetap belum lulus meski dua pemeriksaan berhasil.

[Penjelasan observabilitas deployment IMUII](/articles/imuii-deployment-observability) memberi konteks untuk mengaitkan uji dengan sinyal aplikasi. Untuk skenario formulir, catat waktu permintaan uji dan identitas yang memudahkan pencarian, tanpa memakai data pelanggan. Jika uji gagal, mulai dari bagian proses yang membedakan pengiriman dari konfirmasi. Dengan begitu, tim dapat memeriksa apakah tindakan belum tercatat atau hasilnya saja yang belum ditampilkan.

## Pisahkan pemeriksaan cepat dari penelusuran

Smoke test bertujuan memberi sinyal awal dalam waktu singkat. Tentukan siapa yang menerima hasil dan kapan penelusuran perlu dimulai. Jika ada beberapa rilis berdekatan, [panduan membaca log lintas deployment](/articles/imuii-log-lintas-deployment) membantu mengaitkan kejadian dengan versi yang benar.

Sebelum rilis berikutnya, pilih satu pekerjaan pengguna yang paling penting. Catat hasil yang wajib terlihat dan siapkan lingkungan uji yang tidak mengganggu pengguna. Gunakan pemeriksaan itu bersama status pipeline untuk memutuskan apakah rilis siap dipertahankan atau perlu diperiksa lebih jauh.
