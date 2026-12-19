---
title: "Dashboard IMUII Sepi. Apakah Layanannya Sehat?"
description: "Simulasi monitoring IMUII untuk membedakan layanan tanpa lalu lintas dari layanan yang belum punya cukup bukti kesehatan."
lang: id
date: 2026-12-19
tags: ["IMUII","Monitoring","Observabilitas"]
cover: "/articles/imuii-monitoring-lalu-lintas-sepi.webp"
coverAlt: "Pengembang meninjau aktivitas layanan di depan monitor."
relatedProjects: ["imuii"]
relatedArticles: ["imuii-deployment-observability","imuii-angka-deploy-menutupi-retry"]
links:
  - label: "Proyek IMUII"
    href: "https://www.daffaraihan.my.id/projects/imuii"
draft: false
---

Pada malam hari, dashboard bisa menunjukkan nol permintaan gagal. Bagi operator yang baru menyelesaikan deployment, angka itu tampak menenangkan. Jika tidak ada permintaan yang masuk, belum ada transaksi yang cukup untuk menilai layanan dari sudut pandang pengguna. [IMUII](/projects/imuii) mendokumentasikan monitoring real-time, log, dan deployment. Ketiganya memberi konteks untuk memeriksa apa yang dapat disimpulkan ketika lalu lintas sepi.

## Periksa jumlah permintaan di balik angka kegagalan

**Simulasi:** pada jendela pengamatan 15 menit, layanan A menerima 40 permintaan dan semuanya berhasil. Pada jendela 15 menit yang sama, layanan B belum menerima permintaan. Kedua layanan mencatat nol kegagalan, tetapi hanya layanan A menghasilkan rasio yang dapat dihitung, yakni nol kegagalan dari 40 permintaan. Untuk layanan B, penyebutnya nol. Angka contoh ini tidak berasal dari IMUII.

Uji tampilan menggunakan kedua kondisi tersebut dan minta operator menjelaskan apa yang dapat disimpulkan. Jika ia menyamakan keduanya, tambahkan konteks berupa jumlah permintaan atau keterangan bahwa data belum cukup pada rancangan. [Ulasan observabilitas deployment IMUII](/articles/imuii-deployment-observability) menjelaskan peran log dan monitoring ketika deployment selesai. Uji lalu lintas sepi memperjelas kapan proses rilis sudah tercatat, sementara perilaku layanan masih perlu diperiksa.

## Tambahkan satu pemeriksaan yang bisa diulang

Untuk lingkungan latihan, pilih satu permintaan ringan yang mewakili jalur penting, seperti membuka halaman tanpa data sensitif. Catat waktu, hasil yang diharapkan, dan hasil aktual. Lakukan pemeriksaan yang sama setelah rilis berikutnya. Perluas ke alur lain hanya jika jalur yang dipilih belum menjawab pertanyaan operator.

[Artikel tentang retry deployment](/articles/imuii-angka-deploy-menutupi-retry) menunjukkan bahwa angka keberhasilan bergantung pada unit pengamatan. Pada monitoring, tulis jendela waktu dan jumlah pengamatan berdekatan dengan angka kegagalan. Informasi itu membantu operator membedakan keputusan untuk menunggu data tambahan, memeriksa layanan secara aktif, atau segera menelusuri log. Saat lalu lintas sepi, satu percobaan yang tercatat memberi bukti awal yang dapat diteruskan kepada orang berikutnya.
