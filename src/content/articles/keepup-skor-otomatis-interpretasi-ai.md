---
title: "KeepUp: Memisahkan Skor Otomatis dan Interpretasi AI"
description: "KeepUp memisahkan perhitungan skor kuesioner dari narasi AI agar hasil riset tetap dapat ditelusuri, diperiksa, dan dibaca sesuai konteks."
lang: id
date: 2026-12-10
tags: ["KeepUp", "AI", "Research System", "Data Pipeline", "Mental Health"]
cover: "/articles/keepup-skor-interpretasi.webp"
coverAlt: "Peneliti membandingkan tabel skor terstruktur dengan ringkasan naratif berbantuan AI."
relatedProjects: ["keepup"]
relatedArticles: ["keepup-pipeline-riset-aman-terstruktur", "openai-lean-poincare-4d"]
links:
  - label: "Demo KeepUp"
    href: "https://www.daffaraihan.my.id/projects/keepup/demo"
draft: false
---

Sistem kuesioner berbantuan AI memiliki dua pekerjaan yang mudah tercampur. Pertama, menghitung jawaban berdasarkan aturan yang telah ditentukan. Kedua, mengubah hasil tersebut menjadi narasi yang lebih mudah dibaca. Jika keduanya ditampilkan sebagai satu “jawaban AI”, pengguna akan kesulitan mengetahui bagian mana yang berasal dari perhitungan dan bagian mana yang merupakan interpretasi.

**[KeepUp](/projects/keepup)** adalah backend untuk riset kesehatan mental di Universitas Islam Indonesia. Produk ini menangani autentikasi, role-based access control, pembuatan laporan otomatis, serta interpretasi laporan berbantuan AI. Salah satu pelajaran desain terpentingnya adalah menjaga lapisan skor tetap terlihat sebelum AI menyusun ringkasan.

## Perhitungan harus dapat diperiksa tanpa AI

Jawaban kuesioner terlebih dahulu diubah menjadi skor pada tiap bagian. Sistem kemudian menentukan tingkat berdasarkan batas yang telah dikonfigurasi. Proses seperti ini seharusnya deterministik: input dan aturan yang sama menghasilkan skor yang sama, sehingga peneliti dapat memeriksa perhitungannya tanpa menebak perilaku model bahasa.

Pada **[demo KeepUp](/projects/keepup/demo)**, tahapan penyimpanan jawaban, perhitungan skor, penentuan tingkat, dan penyusunan analisis ditampilkan secara terpisah. Ambang, pertanyaan, identitas, dan hasil pada demo merupakan data contoh; demo bukan alat diagnosis dan tidak membuktikan validitas instrumen penelitian. Pemisahan tahapnya tetap berguna untuk menjelaskan arsitektur informasi.

## AI menjelaskan hasil, bukan menciptakan skor

Setelah tabel skor tersedia, AI dapat membantu menyusun narasi. Narasi tersebut sebaiknya merujuk pada statistik yang sudah dihitung, bukan menghitung ulang angka secara bebas. Dengan batas ini, tim dapat menguji dua lapisan secara berbeda: unit perhitungan diuji terhadap aturan, sedangkan ringkasan AI diperiksa dari kesesuaian, bahasa, dan potensi kesimpulannya melampaui data.

Pemisahan tersebut juga membantu antarmuka. Mahasiswa dapat melihat skor per bagian dan analisis dalam satu laporan, sementara peneliti dapat melihat agregat, tabel peserta, serta ringkasan seluruh pengisi. Narasi menjadi pintu masuk untuk membaca data, bukan pengganti tabel sumber.

## Pandangan mahasiswa dan peneliti tidak identik

Mahasiswa membutuhkan hasil miliknya dalam bahasa yang dapat dipahami. Peneliti memerlukan data lintas responden, filter, ekspor, dan konteks metodologis. KeepUp menggunakan autentikasi dan RBAC untuk menopang perbedaan tanggung jawab tersebut. Artikel **[pipeline riset KeepUp yang aman dan terstruktur](/articles/keepup-pipeline-riset-aman-terstruktur)** membahas fondasi akses serta laporannya; pemisahan skor dan interpretasi menjelaskan bagaimana hasil bergerak melalui pipeline itu.

Ekspor PDF, Excel, atau CSV juga bukan sekadar tombol unduh. Keluaran perlu mempertahankan definisi variabel, periode, dan hubungan dengan data sumber agar analisis lanjutan tidak kehilangan konteks. Informasi proyek menyebut laporan PDF dan Excel otomatis; demo memakai CSV anonim sebagai ilustrasi alur peneliti.

## Validasi lebih penting daripada kefasihan

Ringkasan AI dapat terdengar meyakinkan meski konteksnya kurang. Karena itu, tim riset tetap perlu meninjau isi, membatasi klaim, dan memastikan pengguna memahami bahwa interpretasi bukan diagnosis. Prinsip yang sama muncul pada **[penggunaan Lean untuk memeriksa klaim matematika AI](/articles/openai-lean-poincare-4d)**: keluaran model menjadi lebih berguna ketika ada artefak lain yang dapat diuji.

KeepUp menunjukkan pola implementasi yang sehat: hitung dengan aturan yang jelas, tampilkan hasil terstruktur, gunakan AI untuk membantu membaca, lalu pertahankan manusia sebagai penanggung jawab interpretasi.
