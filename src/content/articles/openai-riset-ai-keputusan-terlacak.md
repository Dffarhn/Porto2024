---
title: "Agen AI Menuntaskan Riset. Keputusannya Terlacak?"
description: "Studi OpenAI menilai apakah peneliti memahami keputusan Codex. Terapkan catatan keputusan untuk memeriksa pilihan yang bisa mengubah hasil."
lang: id
date: 2026-12-22
tags: ["Pengawasan AI","Codex","Reproduksibilitas"]
cover: "/articles/openai-riset-ai-keputusan-terlacak.webp"
coverAlt: "Peneliti membandingkan buku eksperimen dengan jejak pekerjaan di layar."
relatedProjects: []
relatedArticles: ["gemini-agent-persetujuan-tindakan","gemini-helium-ukur-revert"]
links:
  - label: "Studi OpenAI tentang pengawasan manusia"
    href: "https://openai.com/index/human-oversight-of-ai-research/"
draft: false
---

Sebuah eksperimen selesai dan grafiknya terlihat rapi. Saat peneliti ingin mengulangnya, ia tidak bisa menjelaskan kriteria mana yang dipakai agen untuk memasukkan baris data. Log teknis mungkin masih tersedia, tetapi keputusan yang mengubah makna hasil belum tercatat dengan cara yang bisa ditinjau.

Dalam [studi yang diterbitkan OpenAI pada 18 Desember 2026](https://openai.com/index/human-oversight-of-ai-research/), 94 peneliti internal mengikuti survei pemahaman yang mencakup 540 pertanyaan tentang keputusan dalam sesi Codex yang aktif pada pekan sebelumnya. Di antara **266 pertanyaan yang benar-benar dicoba**, 45% dijawab benar. Kelompok tersebut mengecualikan tanggapan yang menyatakan tidak yakin, tidak paham, atau melewatkan pertanyaan. Hasil ini mengukur ingatan dan pemahaman pada survei setelah sesi, dengan lingkup pengguna internal OpenAI.

## Tetapkan keputusan yang perlu dicatat

Dalam analisis data, perubahan aturan penyaringan bisa mengganti himpunan yang diukur. Sebelum pekerjaan dimulai, sebutkan pilihan yang perlu disepakati bersama, seperti definisi baris yang valid dan pembanding. [Pembahasan persetujuan tindakan agen Gemini](/articles/gemini-agent-persetujuan-tindakan) memberi konteks tentang kapan keputusan perlu ditinjau sebelum diteruskan. Pada proses riset, tuliskan keputusan itu bersama alasan dan referensi ke kode atau konfigurasi yang mengubahnya.

Setelah pekerjaan selesai, pilih satu keputusan dan minta rekan mencari buktinya dari catatan. Minta ia menjelaskan bagaimana hasil mungkin berubah jika alternatifnya dipakai. Catatan yang lengkap memberi pijakan untuk mengulang bagian itu tanpa membaca seluruh riwayat percakapan.

## Ukur keterlacakan bersama hasil akhir

[Evaluasi pembatalan edit Gemini Helium](/articles/gemini-helium-ukur-revert) menunjukkan mengapa tinjauan perlu melihat pekerjaan setelah agen selesai. Pada analisis, tim dapat mencatat berapa keputusan penting yang mampu ditemukan peninjau dan berapa lama pencarian bukti memakan waktu. Pilih satu percobaan kecil dan coba aturan ini pada keputusan yang benar-benar mengubah cakupan. Gunakan hasil peninjauan untuk memperjelas apa yang harus dicatat pada percobaan berikutnya.
