---
title: "Chatbot Pesantren Berbasis Dokumen: AHLAN"
description: "AHLAN menghubungkan dokumen pesantren ke chatbot WhatsApp dan Telegram agar calon wali santri mendapat jawaban yang merujuk pada sumber sekolah."
date: 2026-12-07
tags: ["Chatbot AI", "Pesantren", "WhatsApp", "Hermes"]
cover: "/articles/chatbot-pesantren.webp"
coverAlt: "Dokumen informasi pesantren terhubung ke percakapan chatbot."
relatedProjects: ["ahlan", "hermes"]
relatedArticles: ["dari-dashboard-ke-percakapan-ai-agent-operasional", "tryout-kedokteran-online-ai-assistant"]
links:
  - label: "WhatsApp Business Platform Cloud API"
    href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/overview"
  - label: "Telegram Bot API"
    href: "https://core.telegram.org/bots/api"
draft: false
---

Pertanyaan tentang pendaftaran, biaya, jadwal, dan aturan sekolah sering datang lewat chat. Jawabannya mungkin sudah tersedia di brosur atau dokumen pesantren, tetapi staf tetap perlu mencari informasi yang tepat dan menjelaskannya berulang kali.

**[AHLAN](/projects/ahlan)** dibuat untuk membantu pesantren menangani percakapan itu melalui chatbot yang terhubung dengan dokumen milik sekolah. Pesantren dapat mengunggah brosur, informasi biaya, dan aturan. Calon wali santri dapat bertanya lewat WhatsApp atau Telegram, sementara jawaban chatbot menyertakan rujukan ke dokumen sumber. Staf mengelola percakapan dari dashboard dan dapat menindaklanjuti pertanyaan yang belum terjawab.

## Dokumen menjadi bagian dari pengalaman chat

Chatbot layanan pesantren membutuhkan konteks lokal. Informasi biaya dan ketentuan pendaftaran satu sekolah bisa berbeda dari sekolah lain. Karena itu, AHLAN menggunakan dokumen pesantren sebagai sumber jawaban, bukan mengandalkan jawaban umum yang tidak mengenal aturan sekolah tersebut.

Rujukan sumber membantu pengguna memeriksa jawaban. Jika chatbot menyebut syarat atau biaya tertentu, wali santri dapat melihat dari dokumen mana informasi itu berasal. Ini juga memudahkan staf memperbarui konten ketika brosur, jadwal, atau ketentuan berubah.

Cara ini berbeda dari chatbot yang hanya menjawab dengan bahasa lancar. Untuk layanan penerimaan santri baru, jawaban yang dapat diperiksa lebih berguna daripada jawaban yang terdengar meyakinkan tetapi tidak jelas asalnya.

## Dari pertanyaan ke tindak lanjut

Secara konseptual, alur yang diharapkan sederhana: pesan masuk, chatbot mencari konteks di materi sekolah, lalu membalas dengan jawaban dan rujukan. Jika informasi yang dibutuhkan tidak ditemukan atau pertanyaannya perlu keputusan manusia, percakapan dapat ditandai untuk ditindaklanjuti staf.

Bagian terakhir penting. Sistem AHLAN menyediakan dashboard inbox dan log pertanyaan yang belum terjawab agar staf dapat melihat percakapan yang membutuhkan perhatian. Chatbot menjadi bantuan untuk pertanyaan berulang, sementara keputusan yang memerlukan penjelasan personal tetap bisa ditangani manusia.

AHLAN terintegrasi dengan **[Hermes](/projects/hermes)**. Untuk pengembang, kanal pesan juga memiliki kebutuhan integrasi masing-masing: Meta mendokumentasikan WhatsApp Cloud API untuk mengirim dan menerima pesan, sedangkan Telegram menyediakan Bot API berbasis HTTP. Rujukan ini menjelaskan kanalnya; pemilihan kanal tetap mengikuti kebutuhan pesantren dan penggunanya.

## Menjaga jawaban tetap bisa dipercaya

Dokumen yang diunggah perlu dijaga tetap mutakhir. Versi lama sebaiknya dipisahkan dari informasi yang masih berlaku, dan setiap file perlu memiliki nama yang jelas. Jika sumber tidak memuat jawabannya, chatbot sebaiknya menyatakan keterbatasan itu dan mengarahkan pertanyaan ke staf.

AHLAN memperlihatkan bahwa membangun **chatbot pesantren berbasis dokumen** bukan sekadar menghubungkan model AI ke WhatsApp. Produk juga perlu mengelola sumber informasi, menunjukkan rujukan, dan menyediakan jalur tindak lanjut.

Pola yang sama muncul dengan bentuk berbeda pada **[AI agent untuk operasional platform](/articles/dari-dashboard-ke-percakapan-ai-agent-operasional)**. Hermes digunakan untuk menjangkau alur operasional IMUII melalui percakapan. Di **[platform tryout kedokteran](/articles/tryout-kedokteran-online-ai-assistant)**, Hermes hadir sebagai asisten belajar. Peran agent berubah mengikuti pengguna dan tugasnya; batas jawaban tetap harus mengikuti konteks produk.
