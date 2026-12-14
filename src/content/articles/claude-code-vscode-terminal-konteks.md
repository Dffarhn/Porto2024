---
title: "Claude Code di VS Code Bisa Membaca Konteks Terminal"
description: "Pembaruan 13 Desember memberi Claude Code akses ke konteks terminal dan tab. Ini cara memeriksa diagnosis dan batas izin aksesnya."
lang: id
date: 2026-12-14
tags: ["Claude Code","VS Code","AI Coding"]
cover: "/articles/claude-code-vscode-terminal-konteks.webp"
coverAlt: "Pengembang meninjau keluaran terminal di samping tab editor."
relatedProjects: []
relatedArticles: ["claude-async-tools-status-pekerjaan","claude-uptime-sukses-permintaan"]
links:
  - label: "Catatan rilis Anthropic 13 Desember"
    href: "https://claude.com/changelog/vs-code-reads-terminal-and-tabs"
draft: false
---

Pada 13 Desember 2026, [Anthropic mengumumkan pembaruan ekstensi Claude Code untuk VS Code](https://claude.com/changelog/vs-code-reads-terminal-and-tabs). Pengguna dapat bertanya tentang perintah terbaru dan keluarannya dari terminal terintegrasi, serta tab file yang terbuka. Pembaruan ini berguna ketika tim sedang menyelidiki build dan ingin memberi konteks tanpa menyalin keluaran terminal ke kotak percakapan.

## Keluaran terminal menyediakan petunjuk awal

Bayangkan dua perintah dijalankan berturut-turut: pengujian berhasil, sedangkan build gagal. Tanyakan kegagalan mana yang sedang dibahas dan periksa apakah diagnosis menunjuk ke perintah dan bagian keluaran yang sesuai. Gunakan contoh lokal tanpa rahasia. Jika jawaban menyebut sebuah file, lihat apakah rujukan itu benar-benar membantu menjelaskan kegagalan.

Dua tab terbuka juga bisa berasal dari bagian proyek yang berbeda. Sebuah tab memberi petunjuk mengenai pekerjaan pengguna, tetapi keterbukaannya sendiri belum menetapkan kaitan dengan error. Cara menilai jawaban adalah mencocokkannya dengan bukti yang bisa ditinjau kembali.

## Ketahui kapan izin ditanyakan

Menurut Anthropic, pada mode Auto, Plan, atau Bypass permissions, pencarian konteks bisa terjadi tanpa pertanyaan awal. Pada mode Manual dan Accept edits, ekstensi meminta izin sebelum pencarian. Aturan izin memungkinkan pengguna mewajibkan persetujuan atau menonaktifkan akses ke terminal, tab, atau keduanya. Anthropic juga mencatat keterbatasan ketersediaan pada beberapa konfigurasi.

## Uji manfaat dan batas akses dalam satu sesi

Bandingkan waktu sampai diagnosis awal muncul, jumlah rujukan yang benar, serta apakah izin berperilaku sesuai pengaturan. [Pembahasan Claude Async Tools](/articles/claude-async-tools-status-pekerjaan) menunjukkan pentingnya memasangkan hasil dengan pekerjaan asal. [Ulasan pengukuran uptime Claude](/articles/claude-uptime-sukses-permintaan) memisahkan keberhasilan permintaan dari keberhasilan tugas. Untuk diagnosis build, ukur tugasnya sampai pengembang dapat menjelaskan penyebab yang didukung bukti dan memilih pemeriksaan berikutnya. Perubahan cara mengambil konteks bisa mempercepat awal penyelidikan, sementara akurasi diagnosis tetap perlu dievaluasi pada pekerjaan yang benar-benar dijalankan.
