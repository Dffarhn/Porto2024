---
title: "Tanggal Transaksi dan Tanggal Catat Berbeda. Masuk Bulan Mana?"
description: "Simulasi jurnal IT Centrum Finance untuk membedakan tanggal transaksi, pencatatan, dan periode yang dipakai dalam peninjauan."
lang: id
date: 2026-12-19
tags: ["IT Centrum Finance","Jurnal","Periode"]
cover: "/articles/it-centrum-jurnal-batas-bulan.webp"
coverAlt: "Staf keuangan kampus membandingkan catatan jurnal dan kalender."
relatedProjects: ["it-centrum-finance"]
relatedArticles: ["it-centrum-finance-rkat-coa-jurnal","it-centrum-invoice-jurnal-pembalik"]
links:
  - label: "Proyek IT Centrum Finance"
    href: "https://www.daffaraihan.my.id/projects/it-centrum-finance"
draft: false
---

Sebuah transaksi terjadi pada akhir bulan, tetapi buktinya baru dicatat beberapa hari kemudian. Dua orang yang meninjau daftar jurnal bisa menempatkan baris itu pada periode berbeda bila memakai acuan tanggal yang berbeda. [IT Centrum Finance](/projects/it-centrum-finance) mendokumentasikan aplikasi keuangan internal dengan modul jurnal, daftar akun, dan RKAT. Contoh berikut menunjukkan cara meninjau definisi periode menggunakan alur jurnal sebagai konteks.

## Tentukan tanggal yang menjawab pertanyaan peninjau

**Simulasi:** transaksi senilai Rp500.000 terjadi pada 30 November dan dimasukkan pada 2 Desember. Jika daftar aktivitas tim disusun berdasarkan tanggal input, baris itu muncul di Desember. Jika daftar percobaan disusun berdasarkan tanggal kejadian, baris yang sama masuk November. Tampilan tersebut menjawab dua pertanyaan berbeda. Periode pembukuan resmi tetap mengikuti kebijakan unit. Skenario sintetis ini tidak menggambarkan aturan yang diterapkan IT Centrum Finance.

Buat satu contoh tambahan dengan transaksi dan tanggal input berada di bulan yang sama. Kedua daftar seharusnya memasukkan contoh itu pada bulan yang sama, sehingga peninjau dapat melihat bahwa selisih pada kasus pertama muncul dari batas periode. [Penjelasan RKAT, COA, dan jurnal](/articles/it-centrum-finance-rkat-coa-jurnal) memberi konteks mengapa rencana dan pencatatan memakai tujuan yang berbeda.

## Tulis dasar tanggal ketika membagikan hasil

Letakkan keterangan tentang acuan tanggal dekat angka ringkasan atau pada catatan peninjauan. Minta orang lain membuka sumber yang sama dan menunjukkan periode baris contoh. Jika hasilnya berbeda, periksa apakah nama kolom cukup jelas dan apakah filter yang dipilih dapat dikenali kembali.

[Ulasan invoice dan jurnal pembalik](/articles/it-centrum-invoice-jurnal-pembalik) membahas jejak peristiwa ketika pencatatan perlu dikoreksi. Pada uji batas bulan, simpan juga peristiwa yang menyebabkan input terlambat agar tim dapat membedakan keterlambatan dari perubahan transaksi itu sendiri. Sebelum memakai laporan untuk membandingkan periode, pastikan pembaca mengetahui tanggal yang dipakai dan dapat menemukan baris yang jatuh tepat di sekitar batas. Dengan cara itu, perbedaan total bisa dijelaskan dari kejadian yang tercatat.
