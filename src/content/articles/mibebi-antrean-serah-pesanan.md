---
title: "Mibebi: Dari Pesanan Siap hingga Diserahkan"
description: "Demo Mibebi memisahkan pesanan yang siap, sudah dipanggil, dan sudah diterima. Lihat dampaknya pada alur serah terima di kafe."
lang: id
date: 2026-12-12
tags: ["Mibebi","POS Kafe","Antrean Pesanan"]
cover: "/articles/mibebi-antrean-serah-pesanan.webp"
coverAlt: "Barista menyerahkan pesanan kepada pelanggan di meja pengambilan."
relatedProjects: ["mibebi"]
relatedArticles: ["mibebi-pos-kafe-operasional","mibebi-transaksi-void-laporan-konsisten"]
links:
  - label: "Situs Mibebi"
    href: "https://www.mibebi.com/"
draft: false
---

Saat barista menyelesaikan dua minuman berturut-turut, kasir perlu tahu mana yang masih menunggu pelanggan. Jika kata “selesai” mencakup pembuatan dan penyerahan sekaligus, kedua pekerjaan itu sulit dibedakan ketika antrean ramai. [Demo antrean Mibebi](/projects/mibebi/demo) memberi masing-masing kejadian tempat yang berbeda dalam daftar kerja.

## Empat status dengan arti operasional

Demo memakai status menunggu, siap, dipanggil, dan diserahkan. Menunggu menunjukkan bahwa pekerjaan masih berjalan. Siap memberi tanda bahwa pesanan bisa diambil. Dipanggil menandai langkah komunikasi, sementara diserahkan menutup antrean aktif. Demo menyembunyikan pesanan yang telah diserahkan dari daftar antrean aktif.

Contohnya, dua pesanan sudah siap dan satu pelanggan belum datang. Staf bisa menyerahkan pesanan yang sudah diambil, sementara pesanan lain tetap terlihat sebagai pekerjaan yang belum tuntas. Ini membantu menjelaskan manfaat membedakan produksi dari serah terima. Dampak operasional pada kafe sungguhan belum diukur dalam dokumentasi proyek.

## Pemanggilan dan penyerahan perlu dibedakan

Pada demo, tombol pemanggilan mengubah status menjadi dipanggil. Antarmukanya menandai tindakan WhatsApp sebagai simulasi. Untuk mengevaluasi alur serupa, periksa juga kondisi ketika pelanggan belum merespons. Status dipanggil menunjukkan staf sudah mengambil tindakan, tetapi pesanan tetap memerlukan perhatian sampai diterima.

Dalam percobaan sederhana, siapkan tiga pesanan dengan waktu yang berdekatan. Tandai satu sebagai siap, panggil pelanggan, lalu buka antrean kembali. Minta staf lain menyebut pesanan yang masih harus ditangani. Uji itu bisa menunjukkan apakah label cukup jelas saat pekerjaan berganti tangan.

## Hubungkan antrean dengan pekerjaan kasir

[Ulasan POS Mibebi](/articles/mibebi-pos-kafe-operasional) melihat perjalanan pesanan dari QR hingga laporan. Artikel ini memperbesar satu bagian dari perjalanan tersebut, yaitu penyerahan fisik. Pembahasan [transaksi VOID dan laporan](/articles/mibebi-transaksi-void-laporan-konsisten) berangkat dari pekerjaan berbeda, yakni koreksi pencatatan. Pada [proyek Mibebi](/projects/mibebi), pemisahan konteks ini membuat tim dapat menguji baik pencatatan maupun antrean dengan pertanyaan yang sesuai: apakah nilai transaksi tetap benar, dan apakah staf tahu apa yang belum diserahkan?
