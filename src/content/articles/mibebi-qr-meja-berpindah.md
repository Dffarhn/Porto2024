---
title: "Pelanggan Pindah Meja Setelah Scan QR. Pesanan ke Mana?"
description: "Simulasi pesanan QR Mibebi untuk menguji apakah pelanggan dan staf masih memahami tujuan pesanan setelah meja berubah."
lang: id
date: 2026-12-19
tags: ["Mibebi","Pesanan QR","Operasional Kafe"]
cover: "/articles/mibebi-qr-meja-berpindah.webp"
coverAlt: "Pelanggan memindai QR di meja sementara staf memeriksa penanda meja."
relatedProjects: ["mibebi"]
relatedArticles: ["mibebi-pos-kafe-operasional","mibebi-antrean-serah-pesanan"]
links:
  - label: "Mibebi POS"
    href: "https://www.mibebi.com/"
draft: false
---

Pelanggan memindai QR, memilih menu, lalu pindah sebelum mengirim pesanan. Ketika makanan siap, staf perlu tahu ke mana pesanan dibawa. Masalahnya muncul saat konteks tempat duduk di awal pemesanan berbeda dari tempat pelanggan berada saat dilayani. [Mibebi](/projects/mibebi) mendokumentasikan pemesanan QR sebagai bagian dari alur kasir. Kasus pindah meja bisa digunakan untuk menguji apakah pelanggan dan petugas memahami cara melanjutkan pesanan. Detail penetapan meja berikut merupakan skenario uji, karena portofolio tidak menjelaskan mekanisme pengikatan QR ke meja.

## Bandingkan konteks ketika memesan dan ketika menyerahkan

Gunakan dua meja contoh. Mulai pesanan dari meja pertama, pindah ke meja kedua, lalu minta pelanggan menyebut lokasi yang menurutnya akan menerima pesanan. Minta staf menyebut lokasi yang ditunjukkan oleh informasi yang tersedia. Jika jawabannya berbeda, catat kapan perbedaan muncul dan apakah ada cara yang jelas untuk memberi tahu staf.

[Alur pesanan QR dan kasir Mibebi](/articles/mibebi-pos-kafe-operasional) menjelaskan bagaimana pesanan dari pelanggan bertemu dengan pekerjaan operasional. Untuk kasus pindah tempat, pertanyaan utamanya adalah kapan informasi lokasi diperiksa. Uji secara terpisah pada pesanan yang masih disiapkan dan pesanan yang sudah siap diserahkan.

## Catat pengecekan tambahan sebelum pesanan sampai

**Simulasi:** dari 12 pesanan latihan dengan perpindahan meja, empat membutuhkan pengecekan tambahan sebelum diantar. Itu berarti 4 dari 12, sekitar 33%, pada skenario rekaan. Catat penyebab untuk keempatnya. Pelanggan mungkin tidak tahu harus memberi tahu siapa, atau staf sudah mengetahui bahwa orangnya pindah tetapi belum tahu tujuan baru.

[Ulasan perpindahan dari pesanan siap ke diserahkan](/articles/mibebi-antrean-serah-pesanan) memberi konteks tentang tahap akhir alur. Saat meninjau kasus ini, pilih satu titik yang perlu kejelasan, seperti memberi tahu staf sebelum pesanan siap. Ulangi skenario dan cek apakah pelanggan memahami petunjuk serta apakah petugas bisa menjelaskan tujuan pesanan tanpa bertanya ke beberapa orang. Hasil tersebut memberi dasar untuk memperbaiki prosedur atau tampilan yang sedang diuji.
