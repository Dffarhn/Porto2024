---
title: "Skydive: Menguji Koreksi Saat AI Mengoperasikan Mac"
description: "OpenAI merilis Skydive untuk ChatGPT di macOS. Begini cara menilai apakah instruksi baru bisa mengoreksi tindakan yang sedang berjalan."
lang: id
date: 2026-12-16
tags: ["Skydive","OpenAI","macOS","Computer Use"]
cover: "/articles/skydive-uji-koreksi-langsung.webp"
coverAlt: "Seseorang mengamati layar komputer sambil mendiktekan arahan."
relatedProjects: []
relatedArticles: ["gemini-agent-persetujuan-tindakan","claude-code-vscode-terminal-konteks"]
links:
  - label: "Pengumuman Skydive dari OpenAI"
    href: "https://openai.com/id-ID/index/meet-skydive/"
  - label: "Pengumuman di forum resmi OpenAI"
    href: "https://community.openai.com/t/meet-skydive-use-your-computer-at-the-speed-of-thought/1431315"
draft: false
---

Pada 14 Desember 2026, [OpenAI memperkenalkan Skydive](https://openai.com/id-ID/index/meet-skydive/), antarmuka ChatGPT untuk macOS yang dapat melihat layar dan bekerja melalui klik, ketikan, serta navigasi. Pengguna memberi instruksi melalui suara atau teks, memantau pekerjaan, dan bisa mengubah arah selama sesi. [Pengumuman di forum resmi OpenAI](https://community.openai.com/t/meet-skydive-use-your-computer-at-the-speed-of-thought/1431315) mencatat peluncuran bertahap bagi pelanggan ChatGPT Pro di wilayah yang didukung dan Business Premium secara global.

## Buat satu perubahan arah yang mudah diperiksa

Gunakan folder latihan berisi salinan dokumen buatan sendiri. Minta Skydive mengelompokkan dokumen berdasarkan satu atribut yang tampak. Ketika beberapa berkas sudah dipindahkan, ubah arah dengan meminta agar hanya dokumen berjenis tertentu yang dipindah. Catat berkas yang sudah berpindah sebelum instruksi kedua, kemudian periksa bagaimana agen memperlakukan berkas yang tersisa. Instruksi baru yang dijalankan dengan benar masih bisa menyisakan hasil dari instruksi lama.

Pisahkan waktu untuk mengenali koreksi dari waktu untuk memastikan hasil akhir. Seseorang yang bisa mengoreksi dengan cepat tetap perlu mengetahui perubahan apa yang telanjur terjadi. Jika hasilnya berupa daftar berkas, catat jumlah yang salah tempat dan berapa langkah manual yang dibutuhkan untuk merapikan kembali. Gunakan salinan yang bisa dikembalikan untuk mengulang uji dengan kondisi awal serupa.

## Pengambilalihan perlu diuji terpisah

OpenAI menjelaskan bahwa pengguna bisa mengambil alih dengan menggerakkan mouse atau mengakhiri sesi dengan menekan Escape dua kali. Coba pengambilalihan pada titik ketika agen tampak siap mengubah sesuatu, lalu periksa kondisi akhir. Pendekatan ini melengkapi [cara meninjau tindakan sebelum memberi persetujuan pada Gemini Agent](/articles/gemini-agent-persetujuan-tindakan). Persetujuan menilai rencana, sedangkan uji koreksi menilai perubahan arah di tengah eksekusi.

[Ulasan konteks terminal di Claude Code](/articles/claude-code-vscode-terminal-konteks) juga menunjukkan pentingnya memahami informasi yang terlihat oleh asisten. Pada Skydive, penilaian praktis mencakup apakah pengguna dapat melihat apa yang sedang diproses, menyela pada waktunya, dan menjelaskan hasil yang benar tanpa memeriksa seluruh pekerjaan dari awal.
