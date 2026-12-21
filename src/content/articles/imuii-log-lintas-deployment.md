---
title: "Log IMUII Terlihat Sama. Deployment Mana yang Gagal?"
description: "Cara memakai penanda rilis dan waktu untuk membedakan log dari dua deployment berurutan saat menyelidiki gangguan."
lang: id
date: 2026-12-21
tags: ["IMUII","Deployment","Log Aplikasi"]
cover: "/articles/imuii-log-lintas-deployment.webp"
coverAlt: "Pengembang membandingkan catatan terminal di laptop."
relatedProjects: ["imuii"]
relatedArticles: ["imuii-deployment-observability","imuii-angka-deploy-menutupi-retry"]
links:
  - label: "Proyek IMUII"
    href: "https://www.daffaraihan.my.id/projects/imuii"
draft: false
---

Pesan kesalahan muncul beberapa menit setelah rilis. Operator membuka log dan menemukan baris serupa dari sebelum rilis. Jika semua baris dianggap berasal dari versi baru, tim bisa membatalkan deployment yang sebenarnya berjalan baik atau melewatkan perubahan yang memicu gangguan.

[IMUII](/projects/imuii) menghubungkan proyek dengan monitoring, log, dan deployment produksi. Saat tiga informasi tersebut dipakai bersama, waktu kejadian menjadi titik awal penelusuran. Contoh berikut menggambarkan cara membaca bukti yang tersedia. Pencantuman identitas rilis pada tiap baris merupakan praktik yang bisa diterapkan di aplikasi, bergantung pada konfigurasi log masing-masing.

## Pisahkan waktu rilis dan waktu kejadian

Dalam **simulasi**, rilis A aktif sampai 10.00 dan rilis B mengambil alih tepat pukul 10.00 pada satu instance. Ada 12 kejadian dengan pesan sama antara 09.55 dan 10.05. Sembilan terjadi sebelum pergantian dan tiga sesudahnya. Jika asumsi pergantian instan berlaku dan waktu log adalah waktu kejadian, tiga baris berasal dari rilis B. Jendela gabungan berisi pesan dari dua versi dan belum cukup untuk membandingkan tingkat kegagalan tanpa jumlah permintaan.

Dalam pemakaian sebenarnya, instance lama dan baru bisa berjalan bersamaan selama transisi. Catat identitas rilis dan instance bersama waktu kejadian jika aplikasi dapat menyediakannya. Cocokkan penanda itu dengan waktu rollout. Periksa juga apakah tampilan memakai waktu lokal atau UTC. [Panduan observabilitas deployment IMUII](/articles/imuii-deployment-observability) memberi konteks untuk menghubungkan deployment dengan sinyal produksi.

## Kaitkan pesan dengan dampak

Setelah log dikelompokkan, periksa apakah kesalahan muncul pada rute dan jenis permintaan yang sama. Ringkas total kegagalan bersama jumlah permintaan yang dilayani tiap rilis, lalu lihat apakah perubahan terkonsentrasi pada instance tertentu. Jika rilis melibatkan percobaan ulang, [pembahasan retry deployment](/articles/imuii-angka-deploy-menutupi-retry) membantu membaca riwayat langkah yang akhirnya selesai.

Saat giliran jaga, simpan waktu rollout, identitas versi, dan contoh permintaan yang gagal dalam satu catatan insiden. Tim berikutnya bisa memakai catatan itu untuk mengulang penelusuran dan memilih apakah perlu membatalkan rilis, mengisolasi instance, atau melanjutkan pengamatan.
