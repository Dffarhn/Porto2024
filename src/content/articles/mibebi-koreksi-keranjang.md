---
title: "Mibebi: Mengoreksi Keranjang Sebelum Pembayaran"
description: "Demo Mibebi memungkinkan kasir mengubah jumlah sebelum pesanan dicatat. Lihat cara menguji alur koreksi di meja kasir."
lang: id
date: 2026-12-14
tags: ["Mibebi","POS Kafe","UX Kasir"]
cover: "/articles/mibebi-koreksi-keranjang.webp"
coverAlt: "Kasir dan pelanggan memeriksa pesanan pada tablet di meja kasir."
relatedProjects: ["mibebi"]
relatedArticles: ["mibebi-transaksi-void-laporan-konsisten","mibebi-antrean-serah-pesanan"]
links:
  - label: "Demo Mibebi"
    href: "https://www.daffaraihan.my.id/projects/mibebi/demo"
draft: false
---

Pelanggan memesan dua minuman, lalu mengubah jumlahnya ketika kasir membacakan pesanan. Pada saat itu, permintaan masih berada di keranjang dan belum dicatat sebagai transaksi. [Demo Mibebi](/projects/mibebi/demo) menyediakan cara mengubah kuantitas dan menampilkan nilai tiap baris. Keputusan antarmuka ini memberi ruang bagi kasir untuk menyelesaikan koreksi saat konteks pesanan masih jelas.

## Perlihatkan jumlah dan nilai yang berubah

Pada demo, jumlah item bisa diubah dari keranjang. Ketika jumlah menjadi nol, baris item dihapus. Nilai keranjang dihitung kembali dari jumlah dan harga tiap item. Untuk menguji keterbacaan, pilih dua menu berbeda dan ubah salah satu jumlah. Minta kasir menjelaskan baris yang berubah serta dampaknya pada nilai pesanan. Jika kasir perlu membandingkan beberapa layar, periksa letak informasi pada layar saat perubahan terjadi.

Perhatikan juga pemakaian saat ramai. Pengguna bisa menekan tombol dua kali atau mengisi angka yang berbeda dari permintaan pelanggan. Uji dengan data contoh dan minta peninjau membaca kembali pesanan. Pemeriksaan tersebut lebih dekat dengan pekerjaan di kasir dibanding mengamati apakah kontrol jumlah bisa ditekan.

## Periksa momen ketika transaksi dibuat

Coba satu skenario ketika pelanggan membatalkan seluruh isi keranjang. Pada demo, keranjang kosong tidak dapat diteruskan. Setelah pesanan sah dicatat, konteksnya berubah. [Artikel transaksi VOID Mibebi](/articles/mibebi-transaksi-void-laporan-konsisten) membahas koreksi setelah pencatatan dan pengaruhnya pada laporan. Untuk pengujian ini, fokuslah pada tindakan yang terjadi sebelum transaksi dibuat.

## Lanjutkan uji sampai antrean

Saat transaksi diselesaikan pada demo, detail pesanan digunakan untuk membuat entri antrean. Coba ubah satu jumlah, selesaikan pesanan, lalu periksa item yang tampil di antrean. [Pembahasan serah terima pesanan](/articles/mibebi-antrean-serah-pesanan) memperlihatkan cara staf melanjutkan pekerjaan setelah tahap itu. Hubungan tersebut memberi ukuran yang praktis bagi [proyek Mibebi](/projects/mibebi): perubahan terakhir yang disetujui pelanggan tetap terlihat pada catatan yang digunakan staf berikutnya. Ini adalah skenario uji atas demo, bukan laporan hasil dari operasional kafe sungguhan.
