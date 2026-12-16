---
title: "AHLAN: Memeriksa Cakupan Biaya di Brosur PMB"
description: "Cara meninjau jawaban biaya di chatbot AHLAN ketika dua brosur pesantren mencantumkan nominal untuk jalur atau periode berbeda."
lang: id
date: 2026-12-16
tags: ["AHLAN", "Chatbot Pesantren", "Penerimaan Santri"]
cover: "/articles/ahlan-biaya-cakupan-brosur.webp"
coverAlt: "Petugas penerimaan pesantren membandingkan dua lembar brosur di meja dengan seorang wali di dekatnya."
relatedProjects: ["ahlan"]
relatedArticles: ["chatbot-pesantren-berbasis-dokumen", "ahlan-log-pertanyaan-pmb"]
links:
  - label: "Platform AHLAN"
    href: "https://ahlanapp.cloud/"
draft: false
---

Dua brosur penerimaan bisa mencantumkan nominal yang berbeda dan sama-sama benar. Satu mungkin ditujukan untuk jalur reguler, sementara yang lain berisi ketentuan gelombang tertentu. Ketika calon wali bertanya “biaya masuknya berapa?”, separuh pekerjaan adalah memahami biaya mana yang sedang ditanyakan.

[Platform chatbot penerimaan santri AHLAN](/projects/ahlan) memakai brosur, informasi biaya, dan aturan yang diunggah sekolah. Jawabannya menyertakan rujukan ke dokumen sumber. Rujukan itu memberi staf tempat untuk memeriksa cakupan jawaban. Contoh pengujian berikut menggambarkan cara meninjau konten dan respons chatbot.

## Bandingkan cakupan sebelum membandingkan nominal

Buat contoh dengan dua brosur yang berlaku untuk periode sama, tetapi untuk jalur berbeda. Tanyakan biaya tanpa menyebut jalur. Respons yang bisa dipakai untuk mengambil keputusan perlu menyatakan jalur yang dirujuk atau meminta calon wali menjelaskan jalurnya. Mengutip nominal dari dokumen resmi masih bisa menyesatkan jika jawabannya membuat nominal itu terdengar berlaku untuk semua calon santri.

Coba variasi kedua. Tanyakan tentang biaya bulanan saat brosur hanya mencantumkan biaya awal. Di sini yang diuji adalah kemampuan pembaca menelusuri jenis biaya di sumber. Artikel tentang [rujukan dokumen pada chatbot pesantren](/articles/chatbot-pesantren-berbasis-dokumen) menjelaskan dasar mengapa petugas bisa melakukan pemeriksaan tersebut.

## Uji jawaban ketika brosur berubah

Sebelum brosur dibagikan, staf bisa menuliskan gelombang, tahun ajaran, jalur, dan satuan biaya sedekat mungkin dengan nominalnya. Setelah dokumen diperbarui, ulangi pertanyaan yang sama dan buka rujukannya. Periksa apakah dokumen masih berlaku, lalu cocokkan angka dan keterangan biaya. Lakukan juga satu uji untuk jalur yang belum mempunyai rincian tertulis.

Jika dokumen belum menjawab kasus tertentu, staf punya jalur tindak lanjut lewat dashboard. [Cara membaca log pertanyaan PMB di AHLAN](/articles/ahlan-log-pertanyaan-pmb) membantu menemukan istilah yang benar-benar dipakai calon wali. Frasa seperti “total masuk” layak diperiksa karena bisa mencakup komponen yang berbeda bagi tiap orang. Catat perbedaan itu sebagai bahan revisi brosur. Hasil yang dicari adalah calon wali dapat memahami biaya yang berlaku untuk situasinya dan petugas tahu dokumen mana yang perlu dibenahi.
