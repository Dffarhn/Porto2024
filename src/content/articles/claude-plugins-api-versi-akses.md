---
title: "Claude Plugins API: Meninjau Versi dan Akses"
description: "Plugins API tersedia umum bagi organisasi yang memenuhi syarat. Pelajari cara meninjau versi, akses, dan kesiapan pemulihan."
lang: id
date: 2026-12-15
tags: ["Claude Enterprise","Plugins API","Tata Kelola"]
cover: "/articles/claude-plugins-api-versi-akses.webp"
coverAlt: "Tim rilis meninjau dua versi perangkat lunak pada monitor."
relatedProjects: []
relatedArticles: ["claude-auto-router-biaya-kualitas","claude-async-tools-status-pekerjaan"]
links:
  - label: "Catatan resmi Anthropic 14 Desember 2026"
    href: "https://claude.com/changelog/plugins-api-is-generally-available"
draft: false
---

Pada 14 Desember 2026, [Anthropic mengumumkan ketersediaan umum Plugins API](https://claude.com/changelog/plugins-api-is-generally-available) bagi organisasi Claude Enterprise yang memenuhi syarat. Admin dapat melihat daftar plugin, menerbitkan versi, memilih versi yang diterima anggota, serta menentukan akses. Catatan rilis juga menyebut kemampuan meninjau file suatu versi. Pembaruan ini memungkinkan tim menghubungkan pengelolaan plugin dengan prosedur rilis yang sudah ada.

## Tentukan apa yang diperiksa sebelum versi berubah

Pada contoh tinjauan, catat versi yang sekarang dipakai dan fungsi yang harus tetap bekerja setelah pembaruan. Uji fungsi tersebut dengan data contoh di lingkungan yang telah disetujui. Catat bukti hasilnya supaya anggota tim lain bisa membandingkan dua versi tanpa mengandalkan ingatan orang yang melakukan rilis.

Anthropic membedakan izin untuk melihat plugin dan izin untuk menerbitkan, mengatur versi, atau mengubah akses. Dalam proses internal, tetapkan siapa yang meninjau dan siapa yang menyetujui distribusi. Simpan keputusan tersebut di tempat yang bisa dirujuk saat peran tim berganti.

## Siapkan keputusan pemulihan sebelum rilis

Anthropic memberi contoh mengembalikan anggota ke versi sebelumnya jika versi baru bermasalah. Pada latihan, tentukan indikator yang memicu keputusan itu. Contohnya, alur uji yang sebelumnya berhasil kini tidak menghasilkan keluaran yang diperlukan. Setelah pemulihan, jalankan kembali alur yang sama dan catat hasilnya. Dengan demikian, tim dapat membedakan perubahan status versi dari pulihnya pekerjaan yang dilakukan pengguna.

## Verifikasi siapa yang mengalami perubahan

[Pembahasan Claude Auto untuk organisasi](/articles/claude-auto-router-biaya-kualitas) mengangkat pentingnya membaca cakupan pengaturan sebelum mengaktifkannya. Pada plugin, tinjau kelompok yang mendapat akses dan versi yang mereka terima. [Artikel status pekerjaan lewat Claude Async Tools](/articles/claude-async-tools-status-pekerjaan) memberi konteks lain tentang membedakan proses berjalan dan hasil yang sudah bisa dipakai.

Bagi tim kecil, dua catatan cukup untuk memulai: versi yang terlihat oleh kelompok pengguna dan hasil uji pada pekerjaan yang penting. Saat ada laporan masalah, keduanya membantu tim menentukan apakah perlu memperbaiki versi, meninjau akses, atau melanjutkan penyelidikan.
