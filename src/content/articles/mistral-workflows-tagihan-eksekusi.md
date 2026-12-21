---
title: "Workflow Mistral Diulang. Berapa Eksekusi Ditagih?"
description: "Mistral Workflows masuk GA. Telusuri batas satu eksekusi dan beda tarif worker sebelum menghitung biaya alur AI."
lang: id
date: 2026-12-21
tags: ["Mistral Workflows","Orkestrasi AI","Biaya Operasional"]
cover: "/articles/mistral-workflows-tagihan-eksekusi.webp"
coverAlt: "Insinyur meninjau alur persetujuan bersama di depan laptop."
relatedProjects: []
relatedArticles: ["claude-async-tools-status-pekerjaan","mistral-5-biaya-hasil-lolos"]
links:
  - label: "Catatan rilis Mistral"
    href: "https://docs.mistral.ai/resources/release-notes/workflows-ga"
  - label: "Tarif Mistral Studio"
    href: "https://docs.mistral.ai/admin/billing-usage/studio-pricing"
draft: false
---

Satu dokumen gagal diproses ketika layanan eksternal tidak merespons. Operator mencoba lagi, tetapi dasbor bisnis hanya menghitung dokumen yang akhirnya selesai. Perkiraan biaya dari jumlah dokumen itu bisa meleset jika sebuah pekerjaan memicu lebih dari satu eksekusi baru.

[Mistral mencatat perpindahan Workflows ke general availability pada 17 Desember 2026](https://docs.mistral.ai/resources/release-notes/workflows-ga). Platform ini menjalankan alur bertahap yang dapat menunggu persetujuan manusia dan melanjutkan proses setelah kegagalan langkah. Ketersediaan umum memberi alasan untuk menyusun evaluasi operasional yang mencakup pekerjaan tertunda dan kegagalan, selain waktu saat semua langkah berjalan mulus.

## Bedakan pekerjaan bisnis dan eksekusi

Menurut [tarif Studio](https://docs.mistral.ai/admin/billing-usage/studio-pricing), tagihan eksekusi untuk akun self-serve di Mistral Cloud mulai 1 Februari 2027. Tarifnya **US$0,04 per eksekusi** jika pengguna menjalankan worker sendiri dengan orkestrasi Mistral, atau **US$0,10 per eksekusi** pada Managed Deployments. Perbandingan itu berlaku untuk komponen eksekusi. Untuk menilai total, masukkan juga komponen yang relevan seperti penggunaan model dan infrastruktur worker.

Jika 1.000 eksekusi memenuhi kondisi tarif yang sama, biaya bagian eksekusi secara aritmetis menjadi US$40 atau US$100. Dalam ilustrasi itu, seluruh eksekusi diasumsikan dikenakan tarif tersebut. Jumlah dokumen bisa berbeda dari jumlah eksekusi. Dokumentasi tarif menyatakan bahwa percobaan ulang suatu langkah dalam eksekusi yang sedang berjalan tidak menambah hitungan. Sebaliknya, mengulang seluruh workflow membuat eksekusi baru yang dihitung terpisah.

## Uji kasus yang membuat angka berbeda

Pada satu proses contoh, catat identitas dokumen dan identitas eksekusi. Coba keadaan saat peninjau terlambat merespons serta saat sebuah layanan pendukung gagal. [Pembahasan status alat asinkron](/articles/claude-async-tools-status-pekerjaan) memberi konteks untuk membedakan pekerjaan aktif dan pekerjaan yang menunggu. Lalu hitung biaya terhadap pekerjaan yang selesai, selaras dengan [evaluasi biaya per hasil lolos](/articles/mistral-5-biaya-hasil-lolos).

Sebelum memilih cara menjalankan worker, bandingkan log dan tagihan pada sampel yang sama. Pisahkan biaya per eksekusi, biaya model, dan waktu operator. Dengan begitu, perubahan kebijakan retry atau penempatan worker bisa dinilai terhadap dampaknya pada pekerjaan yang benar-benar selesai.
