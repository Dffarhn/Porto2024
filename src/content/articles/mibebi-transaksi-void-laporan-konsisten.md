---
title: "Mibebi: Transaksi VOID Tanpa Merusak Laporan"
description: "Membedah cara Mibebi mempertahankan jejak transaksi yang dibatalkan sambil menjaga omzet dan produk terlaris tetap konsisten."
lang: id
date: 2026-12-11
tags: ["Mibebi", "POS Kafe", "Transaksi VOID", "Audit Trail", "Flutter"]
cover: "/articles/mibebi-transaksi-void.webp"
coverAlt: "Kasir kafe membatalkan transaksi yang salah sementara pemilik meninjau laporan penjualan yang telah diperbarui."
relatedProjects: ["mibebi"]
relatedArticles: ["mibebi-pos-kafe-operasional", "it-centrum-invoice-jurnal-pembalik"]
links:
  - label: "Website Mibebi"
    href: "https://www.mibebi.com/"
draft: false
---

Kesalahan input adalah bagian nyata dari pekerjaan kasir. Jumlah barang bisa keliru, pelanggan dapat mengubah pesanan, atau transaksi telanjur tercatat ketika proses perlu dibatalkan. Tantangan sistem POS bukan sekadar menyediakan tombol hapus, melainkan memastikan koreksi tersebut tidak membuat laporan harian menceritakan hal yang salah.

Pada **[demo interaktif Mibebi](/projects/mibebi/demo)**, transaksi yang dibatalkan diberi status `VOID`. Catatannya tetap terlihat dalam daftar, tetapi tidak ikut dihitung sebagai omzet maupun penjualan produk. Detail kecil ini menunjukkan prinsip penting: histori operasional dan angka laporan mempunyai kebutuhan berbeda.

## Mengapa menghapus transaksi bukan pilihan sederhana

Jika transaksi salah langsung dihapus, tampilan memang menjadi bersih. Namun, orang yang meninjau operasional kehilangan konteks bahwa transaksi itu pernah ada dan kemudian dikoreksi. Sebaliknya, jika transaksi batal tetap dihitung, omzet, jumlah transaksi, dan produk terlaris menjadi terlalu tinggi.

Mibebi memisahkan dua kebutuhan tersebut. Daftar transaksi mempertahankan item yang sudah ditandai `VOID`, sementara perhitungan laporan menyaring transaksi itu. Dalam implementasi demo, pendapatan dan produk terlaris sama-sama berasal dari kumpulan transaksi yang tidak berstatus batal. Dengan begitu, satu keputusan koreksi diterapkan pada beberapa ringkasan, bukan hanya pada angka total.

Pola serupa dibutuhkan ketika dokumen keuangan tidak boleh lenyap begitu saja. Pada proyek berbeda, saya membahas **[jurnal pembalik untuk menjaga jejak koreksi invoice](/articles/it-centrum-invoice-jurnal-pembalik)**. Konteks POS dan akuntansi tidak identik, tetapi keduanya memperlihatkan nilai dari koreksi yang dapat ditelusuri.

## Konfirmasi sebelum mengubah status

Demo Mibebi meminta konfirmasi sebelum transaksi dijadikan `VOID`. Langkah ini menambah sedikit friksi, tetapi friksi tersebut punya fungsi: kasir mendapat kesempatan untuk memeriksa tindakan yang akan memengaruhi laporan. Sesudah dikonfirmasi, sistem mengubah status transaksi alih-alih menghilangkan barisnya.

Ada trade-off yang perlu dijaga. Dialog konfirmasi yang muncul pada setiap tindakan biasa akan memperlambat kerja, sedangkan pembatalan tanpa konfirmasi terlalu mudah dilakukan tidak sengaja. Karena itu, konfirmasi ditempatkan pada tindakan korektif yang berdampak, bukan pada semua perpindahan status pesanan.

Demo juga memperlihatkan status antrean seperti menunggu, siap, dipanggil, dan diserahkan, serta alur pesanan daring dari masuk hingga siap. Status `VOID` memiliki peran berbeda: ia bukan tahap pelayanan berikutnya, tetapi penanda bahwa transaksi dikeluarkan dari perhitungan. Memisahkan makna status mencegah satu label dipakai untuk terlalu banyak tujuan.

## Konsistensi harus berlaku sampai ke ringkasan

Bug yang paling membingungkan sering muncul ketika daftar transaksi sudah benar, tetapi kartu omzet atau produk terlaris belum ikut berubah. Karena itu, sumber perhitungan perlu konsisten. Bila transaksi batal dikecualikan dari omzet, transaksi yang sama juga semestinya tidak menambah frekuensi penjualan menu.

Ilustrasi dan data pada demo bersifat contoh, bukan klaim mengenai volume transaksi atau hasil bisnis pengguna. Demo tersebut berguna untuk menjelaskan perilaku antarmuka dan aturan perhitungan yang terdokumentasi. Ia juga tidak menunjukkan proses refund otomatis; membatalkan catatan transaksi dan mengembalikan pembayaran adalah dua proses yang tidak boleh dianggap sama tanpa integrasi pembayaran yang jelas.

## Dari fitur kecil ke kepercayaan operasional

Artikel sebelumnya membahas **[alur Mibebi dari pesanan QR sampai laporan harian](/articles/mibebi-pos-kafe-operasional)**. Mekanisme `VOID` melengkapi gambaran itu dari sisi keandalan: laporan bukan hanya harus merangkum transaksi yang masuk, tetapi juga merespons koreksi secara konsisten.

Detail proyek, peran saya, dan stack Flutter serta Next.js dapat dilihat pada **[halaman proyek Mibebi](/projects/mibebi)**. Bagi POS, kepercayaan tidak lahir dari dashboard yang ramai. Ia dibangun ketika tindakan kasir, jejak koreksi, dan angka yang dibaca pemilik tetap selaras.

