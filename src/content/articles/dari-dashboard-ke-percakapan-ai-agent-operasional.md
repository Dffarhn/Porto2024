---
title: "Dari Dashboard ke Percakapan: AI Agent untuk Operasional Platform"
description: "Bagaimana Hermes memperluas IMUII dengan jalur percakapan, dan apa yang perlu dijaga agar agent tetap terhubung dengan alur kerja platform."
date: 2026-12-07
tags: ["AI", "Automation", "Developer Tools"]
cover: "/articles/ai-agent-operasional.svg"
coverAlt: "Ilustrasi AI agent di tengah antarmuka platform dengan jalur menuju operasional."
relatedProjects: ["imuii", "hermes"]
relatedArticles: ["chatbot-pesantren-berbasis-dokumen", "tryout-kedokteran-online-ai-assistant"]
draft: false
---

Platform developer operations bisa memiliki banyak kemampuan: menginisialisasi proyek, menghubungkan repositori, melihat log, memantau layanan, hingga menjalankan deployment. Tantangannya bukan hanya menyediakan semua fungsi itu. Pengguna juga perlu cara yang jelas untuk menjangkaunya tanpa terus berpindah konteks.

Itulah salah satu alasan saya menambahkan jalur percakapan ke **[IMUII](/projects/imuii)** melalui **[Hermes @ IMUII](/projects/hermes)**.

## Banyak kemampuan, banyak konteks

IMUII dirancang sebagai platform automasi end-to-end. Proyek dapat dimulai melalui CLI atau diimpor dari GitHub. Platform juga dapat membantu membuat situs dengan AI, lalu menghubungkan proyek ke kebutuhan monitoring, log, dan deployment.

Setiap cara akses punya kelebihan. CLI cocok untuk perintah yang berulang dan alur kerja yang bisa ditulis sebagai langkah-langkah. Dashboard membantu ketika pengguna perlu melihat status dan informasi proyek dalam satu tampilan. Namun, saat seseorang hanya ingin bertanya atau memulai tindakan tertentu, berpindah dari satu alat ke alat lain bisa menambah jeda.

## Menambahkan jalur percakapan

Hermes adalah AI agent persisten yang terintegrasi dengan IMUII. Agent ini dapat diakses dari antarmuka dashboard dan Discord, sehingga alur deployment serta operasional platform dapat dijangkau lewat percakapan.

Perubahan ini bukan sekadar menambahkan kotak chat. Percakapan memberi pengguna cara untuk menyampaikan tujuan dengan bahasa sehari-hari. Sistem kemudian perlu menghubungkan permintaan itu ke kemampuan platform yang tepat dan mengembalikan hasil yang bisa dipahami.

Sebagai gambaran, seseorang dapat meminta bantuan untuk memeriksa kondisi deployment sebuah proyek. Agent yang baik perlu mengetahui proyek yang dimaksud, meminta konteks tambahan jika belum jelas, lalu menyampaikan status atau langkah lanjutan berdasarkan informasi yang benar-benar tersedia. Contoh ini menjelaskan pola interaksi yang diharapkan; tindakan spesifik tetap bergantung pada kemampuan dan izin yang disediakan platform.

## Agent perlu tetap terhubung ke sistem

Antarmuka percakapan akan terasa berguna ketika jawabannya mengikuti keadaan proyek yang sebenarnya. Karena itu, agent sebaiknya menggunakan kemampuan dan data dari platform, bukan memberi kesan seolah-olah suatu tindakan berhasil tanpa hasil yang dapat diperiksa.

Untuk tindakan yang mengubah keadaan sistem, platform perlu tetap menangani validasi dan izin. Pengguna juga perlu mendapat kejelasan mengenai proyek yang dituju, tindakan yang diminta, dan hasil akhirnya. Status, log, atau tautan ke detail terkait membantu percakapan tetap bisa ditelusuri setelah pesan selesai dibaca.

Prinsip ini membuat agent menjadi pintu masuk yang lebih mudah, sambil mempertahankan platform sebagai tempat tindakan dijalankan dan hasilnya diverifikasi.

## Setiap antarmuka punya perannya

Percakapan tidak harus menggantikan dashboard atau CLI. Ketiganya bisa melayani kebutuhan yang berbeda:

- **CLI** untuk perintah yang berulang dan alur kerja teknis.
- **Dashboard** untuk melihat status, konfigurasi, dan detail proyek.
- **Agent** untuk menemukan kemampuan platform dan memulai interaksi dengan bahasa yang lebih alami.

Discord menambah jalur akses ketika pengguna sedang berada di luar dashboard. Namun, hasil tindakan tetap perlu terhubung kembali ke proyek dan status yang sama di IMUII.

## Hermes di konteks produk lain

Hermes juga digunakan di luar operasional developer. Pada **[chatbot pesantren berbasis dokumen](/articles/chatbot-pesantren-berbasis-dokumen)**, agent membantu menjawab pertanyaan berdasarkan materi sekolah. Pada **[tryout kedokteran dengan AI assistant dan live class](/articles/tryout-kedokteran-online-ai-assistant)**, agent ditempatkan dalam pengalaman belajar. Peran agent mengikuti tugas dan sumber informasi yang tersedia di tiap produk.

Nilai AI agent operasional bukan karena semua pekerjaan harus dilakukan lewat chat. Nilainya muncul ketika pengguna lebih cepat menemukan langkah yang dibutuhkan, tanpa kehilangan keterlacakan dan kendali atas sistem.

Dengan Hermes di IMUII, saya mengeksplorasi bagaimana interaksi percakapan dapat melengkapi platform developer operations. Fokusnya adalah membuat kemampuan yang sudah ada lebih mudah dijangkau, sambil menjaga agar tindakan dan hasil tetap berada dalam konteks proyek yang jelas.
