---
title: "Mistral 5 Nano Lebih Murah. Berapa Biaya Hasil Lolos?"
description: "Bandingkan tarif preview Mistral 5 Nano dan Flash lewat biaya per hasil yang lolos pemeriksaan, termasuk percobaan ulang."
lang: id
date: 2026-12-20
tags: ["Mistral 5","Evaluasi AI","Biaya Inferensi"]
cover: "/articles/mistral-5-biaya-hasil-lolos.webp"
coverAlt: "Dua insinyur membandingkan beban kerja inferensi di meja kerja."
relatedProjects: []
relatedArticles: ["openai-enterprise-token-hasil-kerja","claude-auto-router-biaya-kualitas"]
links:
  - label: "Catatan rilis Mistral 5"
    href: "https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview"
  - label: "Pengumuman Mistral AI"
    href: "https://mistral.ai/news/mistral-5/"
draft: false
---

Model dengan tarif setengah harga bisa menghasilkan tagihan lebih besar per pekerjaan selesai jika sistem harus mengulang banyak permintaan. Tim yang sedang memilih model perlu tahu berapa keluaran yang benar-benar bisa dipakai setelah format dan isi diperiksa.

Pada 17 Desember 2026, Mistral AI [mengumumkan sekaligus membuka public preview Mistral 5 Nano dan Flash](https://mistral.ai/news/mistral-5/). [Catatan rilis Mistral](https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview) mencantumkan biaya API Nano sebesar US$0,105 per juta token masukan tanpa cache dan US$0,30 per juta token keluaran. Untuk Flash, tarifnya US$0,21 dan US$0,60 pada kategori yang sama. Tarif pada saat preview memberi dasar perbandingan harga per token.

## Hitung biaya di akhir alur

Misalkan sebuah permintaan memakai 10.000 token masukan tanpa cache dan 1.000 token keluaran. Pada tarif tersebut, biaya satu percobaan sekitar US$0,00135 untuk Nano dan US$0,0027 untuk Flash. Ini contoh hitung dengan volume dan panjang yang diasumsikan. Dalam pemakaian nyata, panjang jawaban, cache, dan pengulangan bisa mengubah total.

Catat penggunaan setiap percobaan, termasuk keluaran yang formatnya gagal atau harus diperiksa ulang. Bagi total tagihan dengan jumlah pekerjaan yang lolos kriteria penerimaan. Jika ada pekerjaan yang akhirnya diproses manual, catat porsi itu juga supaya perbandingan model tidak mengabaikan beban pemeriksa. Pendekatan ini memperluas [pengukuran token per hasil kerja](/articles/openai-enterprise-token-hasil-kerja) dari pencatatan konsumsi ke keputusan pengadaan.

## Uji tugas dengan syarat yang sama

Gunakan kumpulan permintaan dan aturan validasi yang sama untuk kedua model. Untuk ekstraksi data, misalnya, periksa struktur keluaran sekaligus kecocokan dengan dokumen. Kelompokkan hasil menurut jenis tugas agar rata-rata tidak menyembunyikan kegagalan pada dokumen panjang atau ambigu. [Pembahasan biaya dan kualitas router](/articles/claude-auto-router-biaya-kualitas) memberi konteks jika tugas yang berat perlu dipindahkan ke model lain.

Mulai dari satu alur produksi yang punya kriteria lolos yang jelas. Bandingkan biaya per pekerjaan selesai, proporsi pekerjaan yang lolos, dan waktu tunggu di alur itu sebelum memilih model.
