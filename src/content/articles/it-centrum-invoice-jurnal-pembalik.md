---
title: "IT Centrum Finance: Dari Invoice ke Jurnal Pembalik"
description: "Melihat siklus invoice IT Centrum Finance: status pembayaran, pemisahan pajak, dampak ke jurnal, dan pembatalan yang menjaga catatan tetap seimbang."
lang: id
date: 2026-12-09
tags: ["IT Centrum Finance", "Akuntansi", "Invoice", "Jurnal", "Sistem Keuangan"]
cover: "/articles/it-centrum-invoice.webp"
coverAlt: "Staf keuangan meninjau invoice dan alur pembayaran yang terhubung ke jurnal berpasangan pada layar laptop."
relatedProjects: ["it-centrum-finance"]
relatedArticles: ["it-centrum-finance-rkat-coa-jurnal"]
links: []
draft: false
---

Invoice yang berstatus “lunas” baru bermanfaat jika catatan keuangannya ikut berubah dengan benar. Alur pembayaran perlu menghubungkan dokumen tagihan, tanggal penerimaan, jumlah yang masuk, dan pencatatan akuntansi. Di [IT Centrum Finance](/projects/it-centrum-finance), proyek ini berangkat dari kebutuhan sistem keuangan internal yang juga menangani jurnal, RKAT, dan chart of accounts. Kali ini saya menyoroti siklus invoice pada demo interaktifnya, bukan mengulang pengenalan struktur akun dan jurnal.

## Status invoice menjadi pemicu alur berikutnya

Pada [demo IT Centrum Finance](/projects/it-centrum-finance/demo), halaman Client Invoice menampilkan daftar yang bisa disaring menurut klien dan status. Pengguna dapat melihat invoice yang masih berupa draf atau sudah dikirim, membuka rinciannya, lalu menandai tagihan terkirim sebagai lunas dengan memasukkan tanggal pembayaran.

Perubahan status tersebut bukan sekadar mengganti label di layar. Di replika ini, tindakan “Tandai Lunas” membuat jurnal pemasukan yang memuat akun kas atau bank dan akun pendapatan. Jika tarif pajak diisi, nilai penerimaan dipisahkan ke baris akun pajak. Sesudahnya, dashboard dan laporan mengambil angka dari jurnal tersebut. Artinya, status invoice dan buku besar saling terhubung melalui satu peristiwa yang bisa ditinjau, bukan disesuaikan diam-diam di dua tempat.

Pemisahan ini penting ketika nominal invoice tidak identik dengan pendapatan bersih yang dicatat. Dengan menyimpan komponennya pada baris jurnal, sistem dapat menunjukkan bagaimana angka pembayaran dialokasikan. Demo menggunakan akun, proyek, klien, dan nominal fiktif; contoh itu menjelaskan perilaku antarmuka, bukan data transaksi IT Centrum yang sebenarnya.

## Membatalkan tanpa menghapus jejak

Pembatalan memperlihatkan keputusan lain. Jika invoice belum dibayar, demo menandainya batal tanpa jurnal pembalik karena belum ada jurnal pembayaran yang perlu dikoreksi. Jika invoice sudah lunas, sistem menambahkan jurnal pembalik dengan posisi debit dan kredit yang ditukar dari jurnal asal. Catatan awal tetap ada, sementara dampaknya dapat dinetralkan melalui entri baru.

Pendekatan ini memberi jejak yang lebih jelas daripada menghapus transaksi yang pernah memengaruhi laporan. Pembaca laporan dapat menelusuri apa yang dicatat lebih dulu dan koreksi apa yang datang kemudian. Dalam praktiknya, aturan tanggal, alasan pembatalan, hak akses, dan kebutuhan persetujuan juga perlu disesuaikan dengan kebijakan organisasi; demo ini tidak mengklaim telah mencakup seluruh kontrol tersebut.

## Apa yang diajarkan alur ini

Siklus invoice mengingatkan bahwa layar operasional dan laporan bukan dua fitur terpisah. Pembayaran mengubah jurnal; jurnal yang sama menjadi sumber tampilan pada laporan dan dashboard. Karena itu, status harus merepresentasikan kejadian yang jelas, bukan hanya menjadi penanda visual.

[Artikel sebelumnya tentang RKAT, COA, dan jurnal](/articles/it-centrum-finance-rkat-coa-jurnal) membahas fondasi pencatatan. Alur invoice melanjutkan percakapan dengan pertanyaan yang lebih operasional: kapan penerimaan dicatat, bagaimana pajak dipisahkan, dan bagaimana kesalahan dikoreksi tanpa kehilangan konteks. Pada sistem keuangan, kemampuan menjelaskan perubahan sering sama pentingnya dengan kemampuan menyimpan angka.
