---
title: "SantriHub: Satu Data untuk Ustadz, Wali, dan Admin"
description: "SantriHub menghubungkan catatan ustadz, pantauan wali, dan ringkasan admin tanpa mencampur kebutuhan serta hak akses ketiga peran."
lang: id
date: 2026-12-10
tags: ["SantriHub", "Pesantren", "Role-Based Access", "Flutter", "Next.js"]
cover: "/articles/santrihub-tiga-peran.webp"
coverAlt: "Ustadz, wali santri, dan admin mengakses catatan pesantren yang tersinkron melalui perangkat berbeda."
relatedProjects: ["santrihub"]
relatedArticles: ["santrihub-absensi-barcode-per-sesi", "chatbot-pesantren-berbasis-dokumen"]
links:
  - label: "Aplikasi SantriHub"
    href: "https://santrihub-teal.vercel.app/"
draft: false
---

Satu kegiatan pesantren dapat dilihat dari tiga kebutuhan yang berbeda. Ustadz perlu mencatat apa yang terjadi saat sesi berlangsung. Wali ingin mengetahui kondisi anaknya tanpa harus meminta pembaruan satu per satu. Admin membutuhkan gambaran yang cukup lengkap untuk mengelola presensi, izin, tagihan, dan laporan.

**[SantriHub](/projects/santrihub)** menghubungkan kebutuhan tersebut melalui panel web dan aplikasi mobile. Nilai produknya bukan sekadar menyediakan tiga tampilan, melainkan menjaga agar ketiganya bekerja dari catatan yang sama tanpa memberi setiap orang akses yang sama luasnya.

## Ustadz mencatat di titik terdekat dengan kegiatan

Pada alur SantriHub, ustadz membuka sesi, memindai kartu santri, memilih status kehadiran, lalu dapat menambahkan catatan hafalan pada sesi murajaah. Data dimasukkan saat konteksnya masih jelas: siapa santrinya, kegiatan apa yang berlangsung, dan catatan apa yang menyertai kehadiran tersebut.

Artikel **[absensi barcode per sesi](/articles/santrihub-absensi-barcode-per-sesi)** telah membahas mekanisme pencatatan ini. Sudut yang lebih luas adalah apa yang terjadi setelah tombol simpan ditekan. Catatan sesi tidak berhenti sebagai arsip ustadz; informasi yang relevan menjadi dasar bagi tampilan wali dan ringkasan admin.

## Wali membutuhkan konteks, bukan seluruh database

Wali santri tidak membutuhkan dashboard operasional pesantren secara penuh. Mereka memerlukan pandangan yang berhubungan dengan anaknya: riwayat kehadiran, catatan hafalan, pengajuan izin, dan tagihan. Pemisahan ini merupakan keputusan pengalaman pengguna sekaligus batas akses.

Di **[demo interaktif SantriHub](/projects/santrihub/demo)**, pengguna dapat berpindah antara peran ustadz, wali, dan admin untuk melihat hubungan tersebut. Demo memakai data contoh, berjalan tanpa backend produksi, dan tidak merepresentasikan data santri sungguhan. Fungsinya adalah memperlihatkan alur: tindakan pada satu peran dapat mengubah informasi yang dibaca peran lain.

Pengalaman wali juga perlu menjelaskan status. Pengajuan izin yang baru dikirim berbeda dengan izin yang sudah diputuskan. Tagihan yang belum dibayar berbeda dengan pembayaran yang telah tercatat. Tanpa status yang tegas, digitalisasi hanya memindahkan pertanyaan dari percakapan lisan ke layar.

## Admin melihat agregat sekaligus jalur koreksi

Admin membutuhkan ringkasan lintas sesi, tetapi angka agregat tetap harus dapat ditelusuri ke catatan asal. Jika jumlah kehadiran terlihat janggal, admin perlu mengetahui sesi dan entri mana yang perlu diperiksa. Hal yang sama berlaku pada catatan hafalan, izin, dan pembayaran.

Inilah trade-off penting dalam sistem multi-peran. Satu sumber data mengurangi pencatatan berulang, tetapi kesalahan input juga dapat menyebar ke beberapa tampilan. Produk perlu menyediakan jalur koreksi dan menunjukkan perubahan status dengan konsisten. SantriHub mendokumentasikan pembagian akses untuk admin, staf, dan wali; kebijakan rinci seperti audit perubahan dan retensi data tetap harus mengikuti aturan lembaga yang mengoperasikannya.

## Integrasi dinilai dari kesinambungan alur

Next.js melayani panel web, sedangkan Flutter digunakan untuk aplikasi mobile. Pembagian teknologi itu mengikuti konteks penggunaan, tetapi keberhasilan integrasinya dinilai dari kesinambungan catatan: apakah data yang dimasukkan ustadz dapat dipahami wali dan dikelola admin tanpa kehilangan konteks.

Kebutuhan komunikasi eksternal pesantren ditangani oleh produk berbeda. **[AHLAN membantu calon wali melalui percakapan berbasis dokumen](/articles/chatbot-pesantren-berbasis-dokumen)**, sedangkan SantriHub berfokus pada operasional setelah pengguna berada dalam ekosistem pesantren. Keduanya menunjukkan bahwa desain sistem sebaiknya mengikuti peran dan momen kerja, bukan memaksakan satu dashboard untuk semua orang.
