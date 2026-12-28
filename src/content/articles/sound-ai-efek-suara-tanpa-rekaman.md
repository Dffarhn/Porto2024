---
title: "Butuh Efek Suara Baru? Sound Membuat Audio dari Teks"
description: "Sound di ChatGPT dan Codex menghasilkan audio dari deskripsi. Pelajari batas kemampuan dan cara menguji hasil untuk video."
lang: id
date: 2026-12-28
tags: ["OpenAI", "Sound", "AI Generatif", "Audio"]
cover: "/articles/sound-ai-efek-suara-tanpa-rekaman.webp"
coverAlt: "Ilustrasi desainer audio memakai headphone sambil meninjau gelombang suara dan video di studio."
relatedProjects: []
relatedArticles: ["gpt-63-astra-audio-video", "gpt-live-video-konteks-berubah"]
links:
  - label: "Sound System Card OpenAI, 23 Desember 2026"
    href: "https://deploymentsafety.openai.com/sound/introduction"
  - label: "Panduan menghasilkan suara di ChatGPT dan Codex"
    href: "https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex"
draft: false
---

Membuat efek suara untuk animasi sering membutuhkan pencarian rekaman yang cocok dengan waktu gerakan. Pada 23 Desember 2026, [OpenAI menerbitkan Sound System Card](https://deploymentsafety.openai.com/sound/introduction) untuk model yang menghasilkan audio baru dari teks. Kemampuan ini tersedia di ChatGPT dan Codex pada paket berbayar mulai Go menurut kartu tersebut.

## Dari deskripsi ke suara

OpenAI menyebut **empat jenis keluaran** sebagai contoh penggunaan dalam pengumuman 23 Desember, yaitu efek suara, suasana, musik instrumental, dan ujaran. Angka empat menghitung kategori contoh yang disebutkan, bukan skor kualitas atau jumlah keluaran maksimal. Pengguna dapat mendeskripsikan bunyi dan kapan bunyi tertentu diharapkan muncul.

Untuk adegan animasi pintu terbuka, deskripsi dapat memisahkan bunyi engsel, langkah kaki, dan suasana ruangan. Pemisahan tersebut membantu editor memeriksa apakah setiap bunyi muncul pada bagian yang dimaksud. Model menghasilkan audio dari teks dan tidak mendukung pengeditan rekaman audio yang sudah ada menurut kartu sistem. Jika rekaman asli harus dipertahankan, editor masih perlu menangani penyuntingannya dalam perangkat kerja audio yang sesuai.

## Periksa waktu dan isi secara terpisah

Hasil yang terdengar meyakinkan belum tentu sinkron dengan gambar. Coba putar video bersama audio, lalu tandai awal dan akhir peristiwa yang ingin diberi bunyi. Dengarkan kembali tanpa gambar untuk memeriksa suara latar yang mengganggu. Jika hasil perlu diperbaiki, tulis ulang deskripsi dengan urutan peristiwa yang lebih jelas dan bandingkan hasil baru.

[Ulasan analisis audio dan video GPT-6.3 Astra](/articles/gpt-63-astra-audio-video) membahas penggunaan rekaman sebagai masukan untuk memahami peristiwa. [Pembahasan perubahan konteks pada video langsung](/articles/gpt-live-video-konteks-berubah) memberi contoh pentingnya memeriksa urutan waktu. Pada Sound, tugas utamanya menghasilkan audio baru sehingga hasil perlu dinilai terhadap adegan yang akan dipakai.

Kartu sistem juga mengidentifikasi tiga kelompok risiko, yaitu isi ujaran, cara penyampaian, dan bunyi yang dihasilkan. Jumlah kategori ini menjelaskan cakupan pembahasan keselamatan OpenAI, belum menunjukkan tingkat kesalahan pada tiap kategori. Untuk produksi, periksa hak penggunaan materi masukan, kejelasan ujaran, dan kesesuaian konteks sebelum membagikan hasil.

Mulailah dengan satu adegan pendek dan simpan versi deskripsi serta hasilnya. Editor bisa memutuskan apakah audio layak dipakai setelah memeriksa sinkronisasi dan mendengarkan hasil akhir pada perangkat yang relevan.
