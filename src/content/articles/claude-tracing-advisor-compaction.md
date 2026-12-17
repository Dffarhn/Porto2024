---
title: "Claude API Tracing: Menelusuri Advisor dan Compaction"
description: "Pembaruan Claude 16 Desember menampilkan detail panggilan advisor dan compaction dalam trace. Periksa kueri token sebelum memakai dashboard lama."
lang: id
date: 2026-12-17
tags: ["Claude API","Tracing","Managed Agents"]
cover: "/articles/claude-tracing-advisor-compaction.webp"
coverAlt: "Dua pengembang memeriksa garis waktu permintaan model di monitor."
relatedProjects: []
relatedArticles: ["openai-enterprise-token-hasil-kerja","claude-async-tools-status-pekerjaan"]
links:
  - label: "Catatan rilis Claude Platform"
    href: "https://platform.claude.com/docs/id/release-notes/overview"
draft: false
---

Pada 16 Desember 2026, [catatan rilis Claude Platform](https://platform.claude.com/docs/id/release-notes/overview) mengumumkan perluasan cakupan API tracing. Panggilan model dari advisor dapat muncul sebagai span permintaan model dengan informasi model dan token. Tracing juga mencakup compaction pada sesi Managed Agents. Dokumentasi menyebut informasi model dan token compaction berada pada span permintaan modelnya, sehingga kueri lama yang membaca atribut tersebut dari span compaction perlu disesuaikan.

## Telusuri satu sesi sebelum mengubah agregasi

Mulai dengan trace dari tugas uji yang dapat diulang. Tandai bagian yang mewakili pemanggilan biasa dan pemanggilan advisor. Untuk compaction, cari operasi yang mewakili pemadatan konteks lalu periksa span permintaan model terkait. Catat letak atribut yang dipakai oleh kueri lama dan kueri baru. Jika kueri lama menghasilkan nol setelah perubahan, buka trace contoh supaya nilai kosong tidak langsung dibaca sebagai penggunaan nol.

Latihan ini mirip dengan memeriksa [status pekerjaan saat alat Claude berjalan asinkron](/articles/claude-async-tools-status-pekerjaan). Status dan rincian aktivitas bisa berada di bagian berbeda dari alur yang sama. Pada trace sesi, posisi atribut menentukan cara kueri menjumlahkan aktivitas yang berhubungan.

## Cek duplikasi sebelum menafsirkan angka

Pilih satu sesi pendek yang punya beberapa panggilan dan hitung manual dari span permintaan model. Bandingkan dengan hasil dashboard. Jika dua kueri lama dan baru dipakai bersamaan untuk transisi, pastikan satu permintaan tidak masuk dua kali ketika keduanya dibaca. Lalu ulangi pada sesi lebih panjang yang melibatkan compaction dan simpan satu trace acuan agar perubahan dashboard berikutnya bisa diuji ulang.

Setelah angka cocok, pasangkan token dengan hasil pekerjaan. [Pembahasan metrik penggunaan AI enterprise](/articles/openai-enterprise-token-hasil-kerja) menjelaskan pentingnya penyebut yang konsisten. Untuk pengujian agent, bandingkan token per tugas yang hasilnya diterima dan periksa bagaimana keputusan berubah ketika biaya dihitung bersama waktu tinjauan manusia. Detail trace yang lebih baik membantu menjelaskan biaya sesi, sementara penilaian hasil tetap membutuhkan kriteria tugas yang terpisah.
