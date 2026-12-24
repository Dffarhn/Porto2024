---
title: "Sol dan Terra Pensiun. Apa yang Perlu Diuji Ulang?"
description: "Catatan OpenAI 23 Desember menjelaskan perubahan akses Sol dan Terra serta cara mengecek ulang pekerjaan yang diteruskan model pengganti."
lang: id
date: 2026-12-24
tags: ["OpenAI", "Codex", "Evaluasi Model"]
cover: "/articles/openai-sol-terra-cek-pergantian-model.webp"
coverAlt: "Pengembang meninjau perubahan model AI di komputer."
relatedProjects: []
relatedArticles: ["claude-auto-router-biaya-kualitas", "openai-enterprise-token-hasil-kerja"]
links:
  - label: "Catatan rilis model OpenAI"
    href: "https://help.openai.com/en/articles/9624314-model-release-notes"
draft: false
---

Saat melanjutkan percakapan Codex untuk memperbaiki kode, pengembang bisa membuka pekerjaan yang sama dan mendapati model yang menjalankannya sudah berganti. Percakapan sebelumnya masih memberi konteks. Ketepatan model dalam mengikuti batas perubahan dan memeriksa hasil tetap perlu dilihat di pekerjaan itu sendiri.

Pada **23 Desember 2026**, [OpenAI mencatat penghentian model GPT-5.6 Sol dan Terra](https://help.openai.com/en/articles/9624314-model-release-notes) pada beberapa pengalaman untuk pengguna berbayar yang memenuhi syarat. Perubahan mencakup **dua varian di Work**, Sol dan Terra, serta **satu varian di Chat**, Sol. Luna tetap tersedia di Work dan Codex. OpenAI mengatakan perubahan ini tidak memengaruhi API dan mencantumkan pengecualian bagi pengguna serta workspace Daybreak Blue dan pengaturan residensi inferensi UAE untuk Terra.

## Cek konteks yang dibutuhkan untuk meneruskan pekerjaan

Untuk percakapan Codex yang terdampak, OpenAI mengatakan Codex beralih saat pengguna mengirim pesan berikutnya jika ada pengganti yang didukung dan akun memiliki akses. Sebelum meminta perubahan lanjutan, tulis ulang hasil yang diharapkan dalam satu atau dua kalimat. Sebutkan berkas atau bagian yang boleh disentuh dan pemeriksaan yang perlu lulus.

Jenis peralihan ini berbeda dari keputusan memilih model setiap kali memulai tugas baru. [Pembahasan router model dan kualitas keluaran](/articles/claude-auto-router-biaya-kualitas) memberi kerangka untuk menguji apakah penugasan model sesuai dengan kebutuhan tugas.

## Nilai hasil dengan contoh pekerjaan nyata

Jalankan satu tugas rutin dengan keluaran yang bisa diperiksa, misalnya memperbaiki validasi masukan tanpa mengubah format respons. Catat apakah pengujian lulus, berapa banyak koreksi manual yang dibutuhkan, dan apakah perubahan masih sesuai lingkup. [Pembahasan penggunaan token dan hasil pekerjaan](/articles/openai-enterprise-token-hasil-kerja) menjelaskan cara menilai biaya bersama hasil yang dapat diterima.

Untuk pekerjaan yang sudah berjalan, simpan ringkasan keputusan dan kriteria penerimaan di lokasi yang mudah ditemukan. Setelah model beralih, gunakan keduanya untuk meninjau perubahan pertama sebelum meminta agen mengerjakan bagian berikutnya.
