---
title: "HalalMate: Menguji Urutan Teks dari Label Kemasan"
description: "Uji OCR HalalMate dengan label dua kolom dan teks melengkung untuk melihat apakah urutan baca tetap menjaga konteks."
lang: id
date: 2026-12-17
tags: ["HalalMate","OCR","Pengujian"]
cover: "/articles/halalmate-uji-urutan-teks-ocr.webp"
coverAlt: "Pengunjung toko membandingkan dua kemasan sambil memegang ponsel."
relatedProjects: ["halalmate"]
relatedArticles: ["ocr-ai-label-makanan-halalmate","halalmate-bukti-berbeda-saat-belanja"]
links:
  - label: "Demo HalalMate"
    href: "https://www.daffaraihan.my.id/projects/halalmate/demo"
draft: false
---

Pada label dua kolom, semua kata bisa terbaca tetapi urutannya berubah. Judul komposisi dapat terpisah dari daftar bahan, sementara tulisan dari panel sebelah ikut tersisip. Pada [proyek HalalMate](/projects/halalmate), OCR dan OpenAI merupakan bagian dari pipeline pembacaan label. Kasus ini membantu menguji hubungan antarbagian teks sebelum hasilnya dipakai pada tahap berikutnya.

## Bandingkan transkripsi dan urutan baca

Siapkan satu label sintetis dengan judul komposisi dan satu panel terpisah berisi petunjuk penyimpanan. Buat versi satu kolom sebagai pembanding, kemudian versi dua kolom dengan isi sama. Tulis urutan baca yang diharapkan dan tandai batas masing-masing panel. Ukur apakah judul tetap berdekatan dengan daftar yang dimaksud meski seluruh kata muncul pada hasil OCR. Ulangi pada bentuk kemasan melengkung bila memungkinkan, dengan teks yang sama agar pengaruh tata letak lebih mudah dilacak.

[Ulasan pipeline pembacaan label HalalMate](/articles/ocr-ai-label-makanan-halalmate) menjelaskan bagaimana teks hasil OCR menjadi bahan bagi tahap interpretasi. Dalam pengujian, bandingkan keluaran dari gambar dengan transkripsi manual yang susunannya sudah benar. Jika pemahaman membaik pada transkripsi manual, tim memiliki petunjuk untuk meninjau tahap pembacaan gambar terlebih dahulu.

## Uji apa yang harus bertahan ketika tata letak berubah

Pilih beberapa pasangan seperti judul dan paragraf di bawahnya, atau nama bahan dan keterangan dalam tanda kurung. Catat pasangan yang berubah meski kata-katanya masih lengkap. Jika satu baris terpotong, periksa apakah hasil mencampurkan teks tetangga atau menunjukkan bagian yang belum bisa diperiksa. Tujuan uji ini adalah mendokumentasikan bagaimana perbedaan tata letak memengaruhi bukti yang diterima pengguna.

Untuk pengalaman di toko, hubungkan hasilnya dengan [kebutuhan memeriksa bukti saat berbelanja](/articles/halalmate-bukti-berbeda-saat-belanja). Tim dapat membandingkan apakah pengguna lebih mudah mengenali bagian yang perlu dipotret ulang jika antarmuka menunjukkan area yang meragukan. Usulan ini bisa diuji dengan prototipe tanpa mengasumsikan HalalMate sudah menampilkan area OCR. Hasil uji memberi contoh konkret untuk memperbaiki proses pembacaan sebelum memperluas cakupan label.
