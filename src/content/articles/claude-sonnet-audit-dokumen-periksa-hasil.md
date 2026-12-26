---
title: "Claude Sonnet 5.6 Bisa Menemukan Salah dalam Audit Dokumen?"
description: "Uji audit dokumen Sonnet 5.6 menunjukkan potensi dan batas deteksi kesalahan. Simak cara menilai hasil sebelum dipakai tim."
lang: id
date: 2026-12-26
tags: ["Claude Sonnet 5.6","Audit Dokumen","AI","Evaluasi"]
cover: "/articles/claude-sonnet-audit-dokumen-periksa-hasil.webp"
coverAlt: "Ilustrasi dua peneliti membandingkan grafik evaluasi dan catatan dokumen di depan layar."
relatedProjects: []
relatedArticles: ["claude-56-benchmark-effort","keepup-rekonsiliasi-pdf-excel"]
links:
  - label: "Pengumuman Claude Opus 5.6 dan Sonnet 5.6"
    href: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
draft: false
---

Saat tim meminta AI memeriksa dokumen perusahaan, jawaban yang terdengar yakin bisa membuat kesalahan terlewat. Pertanyaan pentingnya adalah berapa banyak kesalahan yang ditemukan dan berapa banyak temuan yang perlu diperiksa ulang. Dalam [pengumuman 21 Desember 2026](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), Anthropic memperkenalkan Claude Sonnet 5.6 dan melaporkan contoh evaluasi audit dokumen dari penguji eksternal.

## Membaca angka audit dengan tepat

Menurut Anthropic, penguji tersebut meminta model memeriksa 540 halaman dokumen perusahaan yang berisi kesalahan yang sengaja ditanam. Sonnet 5.6 menemukan 94% kesalahan yang ditanam, dibandingkan 65% untuk Sonnet 5.5. Selisihnya 29 poin persentase. Penyebut persentase itu adalah kesalahan yang ditanam dalam evaluasi, sementara 540 adalah jumlah halaman. Pengumuman tidak menjelaskan jumlah total kesalahan maupun tingkat temuan keliru pada contoh itu.

Hasil tersebut memberi petunjuk tentang kemampuan memeriksa dokumen panjang dalam kondisi pengujian itu. Dokumen nyata dapat berisi tabel hasil pindai, revisi yang saling bertentangan, dan istilah internal yang tidak muncul dalam contoh uji. Tim perlu mengukur kinerja pada jenis dokumen yang benar-benar digunakan sebelum mengandalkan hasil pemeriksaan.

## Pisahkan pencarian temuan dari persetujuan

Untuk uji awal, siapkan sampel dokumen yang telah ditinjau manusia dan catat lokasi kesalahan yang diketahui. Minta model menyertakan halaman, kutipan pendek, serta alasan untuk setiap temuan. Peninjau dapat memeriksa apakah rujukan benar dan apakah masalahnya memerlukan koreksi. Simpan juga temuan yang terlewat dan temuan keliru agar beban pemeriksaan manusia terlihat.

[Ulasan pencocokan PDF dan Excel di KeepUp](/articles/keepup-rekonsiliasi-pdf-excel) memberi contoh cara menelusuri perbedaan angka dari cakupan data sampai penyajian. Prinsip pemeriksaan sumber itu berguna ketika model menyebut angka yang tampak tidak konsisten. Bila tabel sumber tidak terbaca, tandai bagian tersebut untuk ditinjau langsung.

## Uji sebelum memperluas penggunaan

[Artikel tentang konfigurasi evaluasi Claude](/articles/claude-56-benchmark-effort) membahas pentingnya mencatat batas waktu dan pengaturan. Untuk audit dokumen, catat juga versi berkas, instruksi, dan waktu pemeriksaan. Bandingkan hasil dengan proses yang biasa dipakai tim pada sampel yang sama.

Mulai dari dokumen yang aman digunakan dan tetapkan siapa yang berwenang menyetujui koreksi. Jika hasil konsisten serta peninjau dapat menelusuri setiap temuan, perluas uji secara bertahap. Pertahankan pemeriksaan manusia untuk keputusan yang berdampak besar.
