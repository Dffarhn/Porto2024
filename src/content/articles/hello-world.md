---
title: "Membangun IMUII: dari CLI sampai produksi"
description: "Catatan singkat bagaimana IMUII mengotomatiskan siklus hidup proyek, dan kenapa saya memilih Golang."
date: 2026-12-07
tags: ["Golang", "CI/CD", "Automation"]
cover: "/articles/hello-world.svg"
coverAlt: "Diagram CLI ke pipeline ke production"
relatedProjects: ["imuii", "hermes"]
relatedArticles: []
links:
  - label: "Dokumentasi Astro Content Collections"
    href: "https://docs.astro.build/en/guides/content-collections/"
  - label: "Go"
    href: "https://go.dev/"
draft: true
---

Ini artikel contoh. Hapus atau ubah sesuka hati; file baru cukup ditaruh di `src/content/articles/`.

## Kenapa Golang

IMUII perlu satu binary yang ringan untuk CLI sekaligus layanan di server. [Go](https://go.dev/) cocok untuk itu karena build-nya sederhana dan konsumsi CPU-nya rendah.

## Link di dalam artikel

- Link keluar: gunakan Markdown biasa, seperti [Astro](https://astro.build/).
- Link ke proyek: [IMUII](/projects/imuii) dan [Hermes](/projects/hermes).
- Link ke artikel lain: `[teks](/articles/slug-artikel)`.

## Gambar di dalam artikel

Taruh file di `public/articles/` lalu tulis seperti ini:

![Diagram alur deploy](/articles/hello-world.svg)
*Keterangan gambar ditulis miring tepat di bawahnya.*

## Hasil

Platform ini dipakai di puluhan proyek aktif, dan agen [Hermes](/projects/hermes) menambah cara mengoperasikannya lewat percakapan.
