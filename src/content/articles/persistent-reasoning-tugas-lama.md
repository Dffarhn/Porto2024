---
title: "AI Bisa Bekerja 24 Jam. Kapan Tugas Perlu Dihentikan?"
description: "Persistent reasoning memberi GPT-6.3 Astra waktu hingga 24 jam. Tetapkan hasil antara dan keputusan berhenti untuk tugas panjang."
lang: id
date: 2026-12-18
tags: ["OpenAI API","Persistent Reasoning","Evaluasi AI"]
cover: "/articles/persistent-reasoning-tugas-lama.webp"
coverAlt: "Peneliti memantau pekerjaan AI di monitor dengan jam di latar belakang."
relatedProjects: []
relatedArticles: ["claude-async-tools-status-pekerjaan","anthropic-tim-agen-waktu-token"]
links:
  - label: "Changelog OpenAI API"
    href: "https://developers.openai.com/api/docs/changelog?mw_entry=2026-10-06-71f104dcac3abf24"
  - label: "Panduan persistent reasoning"
    href: "https://developers.openai.com/api/docs/guides/persistent-reasoning"
  - label: "Referensi batas waktu Responses API"
    href: "https://developers.openai.com/api/reference/resources/responses/subresources/input_tokens/methods/count"
draft: false
---

Tugas kompleks bisa menyita waktu meski belum menghasilkan sesuatu yang bisa diperiksa. Ketika asisten diberi waktu lebih panjang, pengguna perlu memutuskan kapan percobaan lanjutan masih masuk akal. Pada **11 Desember 2026**, [OpenAI mencatat peluncuran beta persistent reasoning di Responses API](https://developers.openai.com/api/docs/changelog?mw_entry=2026-10-06-71f104dcac3abf24). [Dokumentasinya](https://developers.openai.com/api/docs/guides/persistent-reasoning) menyebut GPT-6.3 Astra dapat bekerja hingga **24 jam per giliran**. [Referensi Responses API](https://developers.openai.com/api/reference/resources/responses/subresources/input_tokens/methods/count) menjelaskan bahwa batas ini mencakup waktu menunggu alat. Angka tersebut adalah durasi maksimum yang tersedia, bukan hasil pengujian kualitas atau waktu rata-rata.

## Definisikan bukti kemajuan sebelum memulai

Untuk tugas mengelompokkan dokumen contoh, sebutkan keluaran yang perlu tersedia lebih dulu. Sebuah daftar kategori dengan beberapa contoh yang telah diperiksa memberi pengguna sesuatu yang dapat dinilai. Tahap berikutnya bisa menambah cakupan dan mencatat dokumen yang belum masuk kategori. Dengan hasil antara, pengguna tahu bagian pekerjaan mana yang sudah membuahkan hasil meskipun proses keseluruhan berjalan lebih lama.

[Ulasan status pekerjaan pada alat asinkron Claude](/articles/claude-async-tools-status-pekerjaan) menunjukkan pentingnya membedakan status proses dan hasil yang sudah tersedia. Pada tugas panjang, terapkan pemisahan itu pada pembaruan yang diberikan kepada pengguna. Sebuah pesan bahwa pekerjaan masih berjalan memiliki nilai berbeda dari daftar perubahan yang dapat diperiksa.

## Putuskan kapan upaya tambahan sepadan

Sepakati kondisi berhenti, misalnya ketika bahan yang diperlukan belum tersedia atau ketika beberapa percobaan menghasilkan kesalahan yang sama. Catat juga waktu tinjauan manusia yang dibutuhkan. [Pembahasan waktu dan token pada tim agen Anthropic](/articles/anthropic-tim-agen-waktu-token) menunjukkan alasan membandingkan pendekatan pada target hasil yang sama. Untuk satu tugas panjang, bandingkan hasil yang diterima dengan jumlah percobaan dan waktu menunggu.

Pilih satu pekerjaan yang dapat diulang dan kriteria yang bisa dibaca orang lain. Jika waktu tambahan hanya memperpanjang fase menunggu tanpa menghasilkan bukti baru, selesaikan dengan catatan apa yang masih dibutuhkan untuk melanjutkan. Jika keluaran antara terus membaik, gunakan catatan itu untuk menentukan tahap berikutnya.
