---
title: "Gemini di OnStar. Apa yang Berfungsi Saat Sinyal Putus?"
description: "Google dan GM menjelaskan rancangan OnStar yang membagi pekerjaan antara kendaraan dan cloud. Uji perilaku saat koneksi berubah."
lang: id
date: 2026-12-24
tags: ["Gemini","OnStar","AI Hibrida"]
cover: "/articles/gemini-onstar-internet-putus.webp"
coverAlt: "Pengemudi di mobil yang terparkir berbicara ke asisten dasbor."
relatedProjects: []
relatedArticles: ["muse-glimmer-konteks-memori-lokal","gemini-live-duplex-selaan"]
links:
  - label: "Pengumuman Google Cloud"
    href: "https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/gm-onstar-gemini-cadillac-lyriq/"
  - label: "Rilis General Motors"
    href: "https://news.gm.com/home.detail.html/Pages/news/us/en/2026/dec/1222-onstar-ai.html"
draft: false
---

Pengguna memberi perintah singkat tepat ketika mobil keluar dari jangkauan jaringan. Asisten perlu memberi kepastian apakah tugas selesai, masih menunggu, atau perlu dicoba kembali. Jika perpindahan koneksi menyembunyikan hasil tindakan, pengguna bisa mengulang perintah tanpa tahu apa yang sudah dilakukan sistem.

Pada [22 Desember 2026, General Motors mengumumkan rollout OnStar AI Assistant pada Cadillac LYRIQ model tahun 2027](https://news.gm.com/home.detail.html/Pages/news/us/en/2026/dec/1222-onstar-ai.html). [Google Cloud pada hari yang sama](https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/gm-onstar-gemini-cadillac-lyriq/) menjelaskan rancangan hibrida dengan **dua tempat pemrosesan**, yaitu perangkat kendaraan dan cloud. Google menyebut perintah kabin lokal diarahkan ke perangkat, sedangkan penalaran terbuka berjalan di cloud. Tahun model dan jumlah lokasi pemrosesan menggambarkan cakupan produk awal dan rancangan yang diumumkan, tanpa menyatakan seluruh perintah dapat berjalan luring.

## Uji perpindahan sebagai bagian dari tugas

Gunakan kendaraan dalam kondisi aman dan skenario uji terkontrol. Catat apakah satu perintah yang tersedia secara lokal selesai ketika jaringan hilang. Untuk tugas yang memerlukan cloud, cek apakah sistem memberi penjelasan yang dapat dipahami pengguna dan apakah tindakan dilanjutkan saat koneksi kembali. Perhatikan bagaimana hasil berbeda ketika jaringan hilang sebelum permintaan, di tengah respons, dan setelah sistem menyatakan selesai.

[Pembahasan inferensi lokal Muse Glimmer](/articles/muse-glimmer-konteks-memori-lokal) memberi contoh mengapa tugas pada perangkat harus disesuaikan dengan batas eksekusi setempat. Pada asisten kendaraan, batas ini juga perlu dijelaskan dengan respons yang tidak membebani pengguna.

## Periksa apakah status mudah dipahami

Uji apakah pengguna bisa membedakan perintah berhasil dari permintaan yang masih menunggu. [Pengujian selaan pada asisten suara](/articles/gemini-live-duplex-selaan) memberi cara lain untuk menyusun skenario ketika percakapan terputus. Sebelum memperluas fungsi, pilih satu tugas lokal dan satu yang bergantung pada jaringan. Gunakan keduanya untuk memeriksa apakah perpindahan pemrosesan menghasilkan status yang konsisten dan mudah dipahami.
