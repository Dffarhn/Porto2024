---
title: "Hosting Prototipe Rumit? Antigravity Terbitkan Web"
description: "Antigravity Apps menghubungkan agen ke Cloud Run dan Firestore. Kenali batas paket, autentikasi, dan langkah meninjau aplikasi."
lang: id
date: 2026-12-30
tags: ["Google Antigravity","AI Agent","Cloud Run","Firestore"]
cover: "/articles/antigravity-apps-cloud-run.webp"
coverAlt: "Ilustrasi pengembang meninjau pratinjau aplikasi web dengan simbol layanan cloud dan basis data."
relatedProjects: []
relatedArticles: ["imuii-deploy-hijau-uji-alur","codex-preview-iphone-tanpa-mac"]
links:
  - label: "Pengumuman Google Antigravity, 28 Desember 2026"
    href: "https://discuss.ai.google.dev/t/build-and-publish-live-web-apps-straight-from-antigravity/218876"
  - label: "Panduan deployment Antigravity Apps"
    href: "https://antigravity.google/docs/apps/"
draft: false
---

Membuat prototipe dengan agen AI sering berhenti ketika pengembang perlu menyiapkan hosting, basis data, dan login agar orang lain dapat mencoba aplikasi. Pada 28 Desember 2026, [pengumuman Google di forum pengembang](https://discuss.ai.google.dev/t/build-and-publish-live-web-apps-straight-from-antigravity/218876) memperkenalkan alur Antigravity Apps untuk menerbitkan aplikasi web dari percakapan dengan Remote Agents.

## Apa yang dibuat melalui percakapan?

Menurut pengumuman tersebut, alur menghubungkan hosting Google Cloud Run, alamat HTTPS berakhiran `cloud.run`, Cloud Firestore untuk data persisten, serta Google Sign-In melalui Firebase Authentication. Pengguna menghubungkan akun Google Cloud ketika diminta. Agen membantu menyiapkan layanan, lalu memberikan alamat untuk membuka aplikasi.

Google menyebut hingga 10 aplikasi tanpa biaya pada Starter Tier untuk akun personal Google AI Pro atau Ultra yang memenuhi syarat. Batas tersebut adalah jumlah aplikasi dalam penawaran, bukan jaminan bahwa semua akun atau wilayah mendapat akses. [Panduan resmi Antigravity](https://antigravity.google/docs/apps/) menjelaskan pilihan beralih ke proyek Google Cloud berbayar ketika kebutuhan melampaui cakupan Starter Tier.

## Mengapa tautan aktif belum cukup?

Aplikasi yang terbuka di browser belum tentu menyimpan data atau membatasi akses dengan benar. Firestore menyimpan data di layanan terpisah dari proses yang melayani halaman web. Firebase Authentication membantu mengenali pengguna, sementara aturan otorisasi menentukan data yang boleh dibaca dan ditulis. Tim tetap perlu memeriksa aturan tersebut sebelum memasukkan data nyata.

Coba alur dengan akun uji. Buat satu catatan, muat ulang halaman, lalu periksa apakah catatan masih tersedia. Gunakan akun kedua untuk memeriksa apakah data pribadi akun pertama terlindungi. Jika hasilnya berbeda dari harapan, periksa konfigurasi akses dan log layanan sebelum membagikan tautan.

[Ulasan pratinjau aplikasi dengan Codex](/articles/codex-preview-iphone-tanpa-mac) memberi contoh membedakan kemampuan mencoba antarmuka dari kesiapan distribusi. Untuk aplikasi web Antigravity, [panduan uji alur setelah deployment](/articles/imuii-deploy-hijau-uji-alur) membantu menyusun pemeriksaan yang dapat diamati setelah halaman tersedia.

## Siapkan batas biaya dan akses

Periksa kelayakan akun dan ketentuan wilayah sebelum menghubungkan proyek. Untuk kebutuhan domain pihak ketiga atau konfigurasi lebih lanjut, panduan mengarahkan pengguna ke proyek Google Cloud standar. Tinjau pengaturan penagihan dan kepemilikan proyek bersama tim sebelum peningkatan paket.

Mulailah dengan data contoh dan satu alur pengguna. Setelah login, penyimpanan, serta pembatasan akses teruji, tentukan siapa yang bertanggung jawab atas pemeliharaan layanan. Langkah itu membantu tim memakai deployment cepat dengan batas tanggung jawab yang jelas.
