---
title: "Mibebi: Menguji Uang Kurang dan Kembalian"
description: "Demo Mibebi membedakan uang kurang, uang pas, dan kembalian. Tiga skenario ini membantu memeriksa dialog pembayaran tunai."
lang: id
date: 2026-12-15
tags: ["Mibebi","POS","Pembayaran Tunai"]
cover: "/articles/mibebi-tunai-uang-kurang-kembalian.webp"
coverAlt: "Kasir dan pelanggan menghitung kembalian di meja kafe."
relatedProjects: ["mibebi"]
relatedArticles: ["mibebi-harga-promo-konsisten","mibebi-koreksi-keranjang"]
links:
  - label: "Demo Mibebi"
    href: "https://www.daffaraihan.my.id/projects/mibebi/demo"
draft: false
---

Setelah pesanan dipastikan, kasir perlu menjawab pertanyaan yang berbeda dari tahap pemilihan menu: apakah uang yang diterima cukup, dan berapa yang harus dikembalikan? [Demo Mibebi](/projects/mibebi/demo) menampilkan total, kolom uang diterima, dan perbedaan antara jumlah yang kurang dan kembalian. Bagian tersebut memberi contoh konkret untuk menguji perpindahan dari keranjang ke pembayaran tunai.

## Mulai dari total yang sudah disepakati

Selesaikan satu keranjang contoh, lalu catat total sebelum membuka dialog pembayaran. Periksa apakah jumlah yang sama tampil di dialog. [Pembahasan harga promo Mibebi](/articles/mibebi-harga-promo-konsisten) menjelaskan bagaimana nilai item bisa berubah sebelum kasir sampai ke tahap ini. Setelah total ditentukan, uji perubahan pada uang yang diterima sambil memastikan total pesanan tetap sama.

Misalnya, jika total contoh Rp40.800 dan pelanggan menyerahkan Rp40.000, selisihnya Rp800. Pada demo, jumlah yang kurang ditampilkan dan tombol bayar tunai tidak dapat dipakai bila uang belum cukup. Ini memberi kasir kesempatan memperbaiki entri sebelum transaksi dicatat.

## Bandingkan uang pas dan uang lebih

Ulangi skenario dengan jumlah tepat Rp40.800. Demo menyediakan pintasan uang pas. Setelah itu, coba Rp50.000 dan periksa bahwa selisih yang tampil menjadi Rp9.200 sebagai kembalian. Minta rekan membaca kembali apa yang muncul. Periksa apakah ia memahami ketiga angka, yaitu total pesanan, uang diterima, dan kembalian.

Perbedaan label penting karena nilai selisih selalu dapat ditulis sebagai angka positif. Kata di sebelahnya menunjukkan tindakan yang perlu dilakukan. Kasir bisa memilih meminta tambahan atau menyiapkan kembalian berdasarkan status yang sedang terlihat.

## Periksa pembatalan sebelum pembayaran

Jika pelanggan masih ingin mengubah pesanan, coba batalkan dialog dan tinjau keranjang sebelum mencatat transaksi. [Artikel koreksi keranjang Mibebi](/articles/mibebi-koreksi-keranjang) membahas alur perubahan tersebut. Uji menggunakan data contoh dan ulangi tiga kondisi tunai setelah kembali dari keranjang. Contoh ini menjelaskan perilaku demo di [proyek Mibebi](/projects/mibebi). Untuk operasional nyata, tim perlu menguji aturan kas dan rekonsiliasi yang berlaku secara terpisah.
