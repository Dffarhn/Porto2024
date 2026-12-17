---
title: "Wali Harus Mengulang Pertanyaan? Uji Handoff AHLAN"
description: "Cara menilai apakah petugas AHLAN dapat melanjutkan percakapan wali santri dengan konteks yang cukup saat chatbot perlu bantuan."
lang: id
date: 2026-12-17
tags: ["AHLAN","Chatbot","Layanan Pesantren"]
cover: "/articles/ahlan-serah-terima-pertanyaan-wali.webp"
coverAlt: "Dua petugas penerimaan pesantren meninjau catatan tindak lanjut dan ponsel."
relatedProjects: ["ahlan"]
relatedArticles: ["ahlan-whatsapp-telegram-satu-inbox","ahlan-log-pertanyaan-pmb"]
links:
  - label: "Platform AHLAN"
    href: "https://ahlanapp.cloud/"
draft: false
---

Calon wali sudah menjelaskan maksudnya lewat chat. Ketika petugas mengambil alih, ia diminta menjelaskan hal yang sama dari awal. Masalah ini muncul jika percakapan berpindah tangan sebelum pertanyaan yang tersisa dipahami. [AHLAN](/projects/ahlan) mendokumentasikan chatbot WhatsApp dan Telegram dengan rujukan dokumen, inbox terpusat, serta tindak lanjut untuk pertanyaan yang belum terjawab.

## Siapkan konteks yang berguna bagi petugas

Untuk uji alur, buat percakapan contoh ketika chatbot sudah menjelaskan syarat umum, tetapi satu pengecualian membutuhkan jawaban petugas. Mintalah petugas pengganti membaca percakapan dan menyebutkan tiga hal: pertanyaan yang tersisa, jawaban yang sudah diberikan, dan informasi yang masih perlu dikonfirmasi. Jika petugas tetap perlu bertanya, pisahkan klarifikasi baru dari permintaan untuk mengulang detail yang sudah ada.

[Artikel tentang satu inbox WhatsApp dan Telegram](/articles/ahlan-whatsapp-telegram-satu-inbox) menjelaskan dasar akses petugas ke percakapan. Uji handoff berfokus pada apa yang bisa dilakukan petugas setelah menemukan percakapan. Untuk kasus yang memerlukan keputusan khusus, kejelasan konteks dapat membantu petugas memulai tindak lanjut dari pertanyaan yang tepat.

## Ukur berapa kali wali diminta mengulang

**Simulasi:** dari 10 percakapan yang ditangani petugas, wali harus mengulang detail yang sudah diberikan pada 4 percakapan. Itu berarti 40% dari percakapan contoh. Jika pada uji rancangan kedua ada 1 kasus dari 10 skenario yang sama, selisihnya 30 poin persentase. Simulasi ini menunjukkan cara menghitung ukuran tersebut, tanpa memakai percakapan pengguna AHLAN.

Catat alasan pengulangan. Petugas mungkin melewatkan informasi yang sebenarnya ada atau belum tahu bagian mana yang relevan. [Panduan membaca log pertanyaan PMB](/articles/ahlan-log-pertanyaan-pmb) dapat membantu tim memilih pertanyaan berulang untuk dijadikan skenario, sementara evaluasi handoff melihat bagaimana pertanyaan ditangani setelah dialihkan. Hasil uji bisa dipakai untuk menentukan apakah instruksi petugas perlu diperjelas atau apakah konteks penting sulit ditemukan di alur yang sedang ditinjau.

Ulangi pengamatan dengan petugas yang berbeda pada skenario yang setara. Dengan begitu, satu petugas yang sudah hafal kasus tidak mendominasi hasil.
