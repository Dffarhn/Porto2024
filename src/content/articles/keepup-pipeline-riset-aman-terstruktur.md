---
title: "KeepUp: Pipeline Riset yang Aman dan Terstruktur"
description: "KeepUp memadukan autentikasi, RBAC, laporan PDF dan Excel, serta interpretasi AI untuk mendukung alur riset kesehatan mental di UII."
lang: id
date: 2026-12-07
tags: ["Backend", "AI", "Research System", "NestJS"]
cover: "/articles/keepup-pipeline-riset-aman-terstruktur.webp"
coverAlt: "Peneliti meninjau dashboard riset, laporan, dan kontrol akses di ruang kerja kampus."
relatedProjects: ["keepup"]
relatedArticles: ["tryout-kedokteran-online-ai-assistant", "dari-dashboard-ke-percakapan-ai-agent-operasional"]
draft: false
---

Sistem riset sering dibicarakan dari sisi formulir dan analisis. Namun, alur kerja yang dapat dipakai peneliti juga bergantung pada hal yang kurang terlihat: siapa yang boleh mengakses bagian tertentu, bagaimana laporan disiapkan, dan bagaimana hasil berbantuan AI dibaca bersama konteks penelitian.

**[KeepUp](/projects/keepup)** adalah backend system untuk riset kesehatan mental di Universitas Islam Indonesia. Proyek ini mencatat tiga kebutuhan utama: autentikasi yang aman, role-based access control (RBAC), dan pembuatan laporan otomatis dalam format PDF serta Excel. KeepUp juga memiliki fitur interpretasi laporan berbantuan AI. Implementasinya menggunakan NestJS, PostgreSQL, Redis, dan OpenAI API.

## Akses sesuai peran

Autentikasi menjawab siapa yang masuk ke sistem. RBAC melanjutkan pertanyaan itu: setelah masuk, tindakan apa yang boleh dilakukan akun tersebut? Memisahkan dua hal ini membuat aturan akses lebih mudah dipahami dan ditinjau. Dalam konteks riset, tim sebaiknya mendefinisikan peran berdasarkan tanggung jawab kerja, bukan memberi semua akun hak yang sama secara otomatis.

Catatan proyek menyebut KeepUp memiliki autentikasi dan RBAC, tetapi tidak merinci matriks peran atau kebijakan penyimpanan data. Karena itu, artikel ini tidak mengasumsikan konfigurasi tertentu. Detail seperti masa retensi, audit akses, dan pemisahan data perlu dijelaskan dari dokumentasi implementasi jika ingin dinilai lebih jauh.

## Laporan otomatis menyederhanakan pekerjaan berulang

Menyusun ringkasan untuk beberapa format dapat menyita waktu, terutama ketika peneliti harus menyalin informasi yang sama ke dokumen berbeda. Pembuatan laporan PDF dan Excel secara otomatis menyediakan jalur yang lebih terstruktur untuk menghasilkan keluaran tersebut. Tujuan otomatisasi bukan menggantikan pemeriksaan, tetapi mengurangi bagian administratif yang berulang.

Supaya hasilnya bisa dipercaya, sumber data dan logika perhitungan tetap perlu dapat ditelusuri. Pengguna juga perlu memeriksa apakah nilai yang tampil sesuai dengan periode, filter, dan definisi variabel yang dipakai. Kemampuan ekspor format file sendiri belum membuktikan keakuratan analisis; validasi tetap bergantung pada aturan dan pemeriksaan yang diterapkan tim riset.

## Interpretasi AI tetap membutuhkan konteks

KeepUp menambahkan interpretasi laporan berbantuan AI. Fitur itu dapat membantu pengguna membaca ringkasan, tetapi laporan tidak berdiri sendiri: definisi variabel, cara pengumpulan data, dan batas penelitian ikut menentukan arti hasil. Karena itu, keluaran AI sebaiknya diperlakukan sebagai bantuan membaca, lalu diperiksa oleh peneliti yang memahami rancangan studi.

Kebutuhan ini beririsan dengan produk lain yang memakai AI untuk tujuan berbeda. Artikel tentang **[AI assistant pada platform tryout kedokteran](/articles/tryout-kedokteran-online-ai-assistant)** membahas bantuan belajar, sedangkan KeepUp berfokus pada pipeline riset. Di keduanya, kegunaan AI ditentukan oleh batas peran dan konteks yang disediakan sistem. Artikel **[AI agent untuk operasional platform](/articles/dari-dashboard-ke-percakapan-ai-agent-operasional)** juga membahas pentingnya menautkan agent ke alur kerja yang jelas.

## Infrastruktur mendukung alur, bukan menjadi tujuan

NestJS, PostgreSQL, Redis, dan OpenAI API tercatat sebagai teknologi proyek. Pemilihannya mendukung komponen backend dan fitur AI yang dibutuhkan, tetapi daftar teknologi saja tidak menjelaskan kualitas sistem. Kejelasan izin, konsistensi laporan, dan pengalaman peneliti tetap menjadi hal yang perlu dinilai dari perilaku aplikasi.

KeepUp memperlihatkan bahwa produk berbantuan AI dapat dimulai dari fondasi operasional: autentikasi, pembatasan akses, dan laporan yang bisa digunakan kembali. **[Lihat detail proyek KeepUp](/projects/keepup)** untuk konteks proyek dan cakupan fiturnya.
