---
title: "Jadwal PMB Diperpanjang. AHLAN Mengutip Tanggal Mana?"
description: "Simulasi pengumuman perpanjangan membantu pengelola AHLAN menguji tanggal PMB saat brosur dan surat terbaru masih beredar."
lang: id
date: 2026-12-22
tags: ["AHLAN","Penerimaan Santri","Jadwal PMB"]
cover: "/articles/ahlan-jadwal-pmb-perpanjangan.webp"
coverAlt: "Petugas penerimaan pesantren meninjau brosur bersama calon wali."
relatedProjects: ["ahlan"]
relatedArticles: ["chatbot-pesantren-berbasis-dokumen","ahlan-rujukan-tepat-pertanyaan-wali"]
links:
  - label: "Situs AHLAN"
    href: "https://ahlanapp.cloud/"
draft: false
---

Seorang calon wali membaca bahwa pendaftaran ditutup hari Jumat. Di kanal lain ia menemukan surat perpanjangan hingga Senin. Keduanya membawa nama sekolah yang sama. Jika chatbot hanya mencari kalimat yang paling mirip dengan pertanyaan, calon wali bisa mendapat tanggal yang sudah diganti dan melewatkan kesempatan mendaftar.

[AHLAN](/projects/ahlan) membantu pesantren menjawab pertanyaan penerimaan dari dokumen yang diunggah, dengan rujukan sumber. Pengujian berikut menempatkan dua dokumen yang sama-sama resmi dalam satu skenario, lalu menilai apakah jawaban bisa menjelaskan kapan aturan berubah. Contoh ini dapat dijalankan petugas dengan dokumen uji, tanpa mengasumsikan adanya pengelolaan versi otomatis.

## Uji tanggal bersama cakupannya

Dalam **simulasi**, brosur awal menyebut penutupan pada tanggal 10. Surat yang disahkan kemudian memperpanjang jalur reguler hingga tanggal 13. Asumsikan perpanjangan tidak berlaku pada jalur lain. Siapkan tiga pertanyaan, yaitu tanggal tutup jalur reguler, tanggal tutup jalur lain, dan tanggal tutup tanpa menyebut jalur. Selisih tiga hari hanya berlaku untuk satu jalur pada contoh ini. Jika semua jawaban menyebut tanggal 13, penguji bisa memeriksa dokumen yang dirujuk dan mencari keterangan cakupan yang terlewat.

[Penjelasan chatbot berbasis dokumen](/articles/chatbot-pesantren-berbasis-dokumen) memberi konteks tentang peran sumber dalam jawaban. Ketika memperbarui dokumen, petugas dapat mencatat tanggal mulai berlaku, jalur, dan ketentuan yang diganti pada bagian yang mudah ditemukan. Pertanyaan tanpa jalur perlu diberi batas cakupan atau dimintai klarifikasi.

## Tinjau jawaban setelah perubahan diumumkan

Ulangi pertanyaan dari sudut pandang wali yang sudah membaca brosur lama. Minta penjelasan singkat mengapa tanggalnya berbeda. [Uji kecocokan rujukan AHLAN](/articles/ahlan-rujukan-tepat-pertanyaan-wali) membantu memeriksa apakah jawaban dan dokumen menjelaskan keputusan yang sama.

Sebelum pengumuman disebar, siapkan satu contoh untuk jalur yang berubah dan satu untuk jalur yang tetap. Petugas bisa menjalankan pertanyaan yang sama setelah pembaruan berikutnya dan memeriksa kedua jawaban sebelum meneruskan tautan kepada calon wali.
