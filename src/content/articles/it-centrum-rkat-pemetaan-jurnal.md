---
title: "IT Centrum Finance: Memetakan RKAT ke Jurnal"
description: "Contoh cara meninjau pemetaan RKAT dan jurnal ketika satu kegiatan menyentuh beberapa akun atau satu akun dipakai lintas kegiatan."
lang: id
date: 2026-12-17
tags: ["IT Centrum Finance","RKAT","Jurnal"]
cover: "/articles/it-centrum-rkat-pemetaan-jurnal.webp"
coverAlt: "Dua staf kampus memeriksa lembar anggaran dan jurnal di meja."
relatedProjects: ["it-centrum-finance"]
relatedArticles: ["it-centrum-finance-rkat-coa-jurnal","it-centrum-coa-nama-akun"]
links:
  - label: "Proyek IT Centrum Finance"
    href: "https://www.daffaraihan.my.id/projects/it-centrum-finance"
draft: false
---

Satu kegiatan dalam anggaran bisa melibatkan beberapa jenis pengeluaran. Pada saat yang sama, satu akun biaya bisa dipakai oleh lebih dari satu kegiatan. Jika peninjau ingin membandingkan rencana dengan pencatatan, nama akun saja belum tentu cukup untuk menentukan hubungan keduanya. [IT Centrum Finance](/projects/it-centrum-finance) mendokumentasikan modul RKAT, chart of accounts, dan jurnal. Contoh berikut memakai ketiganya untuk membahas keputusan pemetaan yang dapat ditinjau sebelum otomatisasi.

## Tentukan unit yang dibandingkan

Buat satu skenario dengan dua kegiatan yang menggunakan akun pengeluaran yang sama. Tambahkan contoh kedua dengan satu kegiatan yang mencakup dua akun. Untuk masing-masing baris, tulis kegiatan, periode, serta akun yang akan dipakai. Lalu minta dua peninjau mengelompokkan jurnal contoh secara terpisah. Jika kelompok mereka berbeda, telusuri apakah data kegiatan tersedia atau keduanya mengandalkan deskripsi bebas.

[Penjelasan peran RKAT, COA, dan jurnal](/articles/it-centrum-finance-rkat-coa-jurnal) membedakan rencana dari pencatatan. [Pembahasan penamaan akun COA](/articles/it-centrum-coa-nama-akun) membantu mengurangi pilihan akun yang ambigu. Pemetaan ke kegiatan tetap memerlukan aturan tambahan ketika akun yang sama digunakan oleh beberapa kegiatan.

## Sediakan jalur untuk kasus yang belum bisa dipetakan

Pada contoh rekonsiliasi, sisakan satu transaksi tanpa rujukan kegiatan. Tinjau bagaimana angka total dibaca ketika baris tersebut masih menunggu keputusan. Bila dipisahkan sebagai baris yang belum terpetakan, peninjau bisa menanyakan rujukan yang hilang tanpa menebak kategori. Setelah rujukan ditemukan, periksa apakah perubahan penempatan menjaga jumlah transaksi keseluruhan.

Skenario ini adalah rancangan uji, sementara rincian rekonsiliasi otomatis tidak dijelaskan pada halaman proyek. Gunakan angka sintetis yang cukup kecil untuk dihitung ulang dengan tangan. Sertakan alasan setiap pemetaan dan periksa apakah orang lain dapat mengulangi hasil setelah menerima skenario yang sama. Jika hasil masih bergantung pada orang tertentu, pertanyaan berikutnya adalah informasi apa yang perlu dibuat eksplisit pada pencatatan. Dengan begitu, pekerjaan desain berangkat dari kasus yang bisa diperiksa dan setiap selisih dapat ditelusuri tanpa mengganti definisi di tengah proses.
