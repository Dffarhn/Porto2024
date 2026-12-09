---
title: "AHLAN: Satu Inbox untuk WhatsApp dan Telegram"
description: "AHLAN menyatukan percakapan WhatsApp dan Telegram agar staf pesantren dapat menjaga konteks, status, dan tindak lanjut dalam satu inbox."
lang: id
date: 2026-12-09
tags: ["AHLAN", "WhatsApp", "Telegram", "Chatbot AI", "Customer Support"]
cover: "/articles/ahlan-whatsapp-telegram.webp"
coverAlt: "Staf pesantren mengelola percakapan WhatsApp dan Telegram dari satu dashboard AHLAN."
relatedProjects: ["ahlan", "hermes"]
relatedArticles: ["chatbot-pesantren-berbasis-dokumen", "dari-dashboard-ke-percakapan-ai-agent-operasional"]
links:
  - label: "AHLAN"
    href: "https://ahlanapp.cloud/"
draft: false
---

Calon wali santri tidak selalu datang melalui kanal yang sama. Sebagian terbiasa menggunakan WhatsApp, sebagian lain memilih Telegram. Bagi pengguna, pilihan itu sederhana. Bagi pengelola layanan, dua kanal bisa menghasilkan riwayat yang terpisah, tindak lanjut yang terlambat, dan konteks yang hilang ketika percakapan berpindah tangan.

**[AHLAN](/projects/ahlan)** dirancang untuk menerima percakapan melalui WhatsApp dan Telegram, sementara staf mengelolanya dari dashboard terpusat. Sudut pentingnya bukan sekadar “bot tersedia di dua aplikasi”, melainkan bagaimana kedua pintu masuk itu tetap menjadi satu alur kerja operasional.

## Kanal berbeda, pekerjaan staf tetap satu

Jika setiap kanal berdiri sendiri, staf harus memeriksa dua tempat dan menyusun ulang prioritas secara manual. Inbox terpusat mengubah fokus tersebut: pesan dapat dilihat sebagai antrean percakapan, bukan sebagai kumpulan aplikasi yang harus dibuka bergantian.

Dalam informasi proyek AHLAN, dashboard juga memuat percakapan dan log pertanyaan yang belum terjawab. Kombinasi ini penting karena staf tidak hanya perlu membaca pesan masuk. Mereka perlu mengetahui percakapan mana yang masih aktif, mana yang membutuhkan bantuan manusia, dan mana yang sudah selesai.

Replika interaktif di **[demo AHLAN](/projects/ahlan/demo)** memperlihatkan gagasan status seperti aktif, handoff, dan selesai. Data di dalam demo bersifat contoh dan demo tidak benar-benar tersambung ke kanal eksternal. Namun, alurnya membantu menjelaskan keputusan produknya: otomatisasi perlu memiliki titik serah yang terlihat jelas oleh operator.

## Handoff harus membawa konteks

Bot dapat menangani pertanyaan berulang, tetapi tidak semua pesan layak dijawab otomatis. Pertanyaan yang tidak didukung dokumen, kasus yang membutuhkan pertimbangan staf, atau percakapan sensitif perlu dialihkan tanpa memaksa pengguna mengulang semuanya dari awal.

Karena itu, nilai inbox tidak berhenti pada daftar chat. Riwayat pertanyaan, jawaban, dan sumber yang dipakai perlu tetap dapat dibaca saat staf mengambil alih. Artikel **[chatbot pesantren berbasis dokumen](/articles/chatbot-pesantren-berbasis-dokumen)** membahas sisi pengetahuan AHLAN: pesantren mengunggah brosur, biaya, dan aturan agar jawaban merujuk ke materi sekolah. Inbox melengkapi sisi tersebut dengan jalur operasional ketika pengetahuan itu belum cukup.

## Konsistensi adalah keputusan produk

Menghadirkan dua kanal menambah beberapa trade-off. Format pesan bisa berbeda, identitas pengguna belum tentu langsung cocok, dan kemampuan antarmuka setiap kanal tidak sama. Produk sebaiknya tidak memaksakan pengalaman visual yang identik. Yang lebih penting adalah konsistensi pada hal-hal yang berdampak: konteks pertanyaan, sumber jawaban, status tindak lanjut, dan batas kapan manusia perlu masuk.

Pendekatan ini juga menahan godaan untuk mengukur keberhasilan hanya dari jumlah jawaban otomatis. Pertanyaan yang terdeteksi belum terjawab justru merupakan masukan produk. Staf dapat melihat celah informasi, lalu memperbarui dokumen atau memperbaiki alur layanan.

AHLAN menggunakan **[Hermes sebagai bagian dari sistem agent](/projects/hermes)**. Pola serupa—percakapan sebagai pintu masuk menuju pekerjaan—muncul pada **[agent operasional IMUII](/articles/dari-dashboard-ke-percakapan-ai-agent-operasional)**, walaupun domain dan tugasnya berbeda. Pelajaran yang sama berlaku: kanal chat akan bernilai ketika terhubung dengan konteks dan tindak lanjut, bukan ketika hanya mampu mengirim balasan.
