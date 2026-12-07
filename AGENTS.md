# Panduan untuk AI (Claude, ChatGPT, dll.)

Situs ini statis (Astro). Push ke `main` => Vercel build & deploy otomatis. Semua konten berbasis file, jadi cukup edit/tambah file lalu commit.
Sebelum push, jalankan `npm run build` (menjalankan `astro check` + build) dan pastikan lolos.

## Menambah artikel

Buat file `src/content/articles/<slug>.md` (slug = nama file, huruf kecil, pakai `-`).

```md
---
title: "Judul"
description: "Ringkasan 50-160 karakter, menjawab isi artikel (snippet Google & kartu share)"
lang: id                    # id (default) atau en, sesuai bahasa isi artikel
date: 2026-12-07            # YYYY-MM-DD
updated: 2026-12-10         # opsional
tags: ["Golang", "CI/CD"]
cover: "/articles/slug-artikel.jpg"   # WAJIB, gambar sampul (16:10 / 16:9 ideal)
coverAlt: "Deskripsi singkat gambar"       # WAJIB
relatedProjects: ["imuii"]  # slug dari src/data/projects.ts
relatedArticles: ["slug-artikel-lain"]  # nama file artikel lain tanpa .md
links:                      # referensi, tampil di bagian "Links"
  - label: "Nama link"
    href: "https://contoh.com"   # harus URL lengkap
draft: false                # true = tidak ikut build
---

Isi artikel dalam Markdown. Link di dalam teks:
- keluar: [teks](https://contoh.com)
- proyek: [IMUII](/projects/imuii)
- artikel lain: [teks](/articles/slug-artikel)
- gambar di isi: ![alt](/articles/foto.jpg) lalu baris berikutnya *keterangan miring*
```

Gambar: simpan di `public/articles/` (jpg/png/webp, usahakan < 300 KB, lebar ~1600px) dan rujuk dengan path `/articles/nama-file.ext`.
**Setiap artikel wajib punya `cover` dan `coverAlt`**; tanpa itu `npm run build` gagal dan artikel tidak akan tayang.
Cover tampil di daftar artikel, di atas artikel, dan jadi gambar saat dibagikan (SVG tidak dipakai untuk share, otomatis pakai gambar default).

### Aturan SEO (dicek build / dibuat otomatis)

- `description` 50-160 karakter (build gagal di luar itu). Jangan sama antar artikel; tulis kalimat yang menjelaskan isi, bukan pembuka umum.
- `title` ideal <= 60 karakter (judul tab ditambah " | Daffa Raihan"), memuat kata kunci utama di depan.
- `lang` harus sesuai bahasa tulisan, supaya `<html lang>`, `og:locale` dan JSON-LD benar.
- Isi artikel: satu topik, minimal ~300 kata, subjudul `##` (jangan pakai `#`, judul sudah H1), dan minimal 2 link internal ke `/projects/...` atau `/articles/...`.
- Cover: `.webp`/`.jpg`/`.png` rasio ~16:9 atau 1.91:1, lebar >= 1200px. Cover `.svg` tidak bisa dipakai sebagai gambar share (jatuh ke gambar default), jadi hindari.
- Gambar di isi wajib punya alt yang deskriptif.
- `updated:` diisi saat artikel direvisi; dipakai sebagai `lastmod` di sitemap dan `dateModified`.
- Otomatis dibuat: canonical, Open Graph + `article:*`, Twitter card, JSON-LD (BlogPosting, Breadcrumb, Blog/ItemList di `/articles`), sitemap dengan `lastmod`, `/rss.xml`, daftar artikel di `/llms.txt`, dan "Related articles" (diisi otomatis dari tag yang sama bila `relatedArticles` kosong). Artikel `draft: true` tidak masuk satu pun dari itu.

Slug yang salah di `relatedProjects`/`relatedArticles` diabaikan diam-diam, jadi cek ejaannya.
`public/llms.txt` sudah dipindah: edit profil di `src/data/llms-base.txt`, daftar artikel ditambahkan otomatis.

## Menambah mockup interaktif ("web dalam web")

Edit `src/data/mockups.ts`, tambahkan entri di objek `mockups` dengan **key = slug proyek** (harus ada di `src/data/projects.ts`).
Tidak perlu menulis React: `screens` (menu samping) berisi `blocks` bertipe `text | stats | list | cards | table | chat | terminal | form`.
Lihat entri `imuii` sebagai contoh dan union `Block` di file yang sama untuk field lengkapnya.
Gunakan data demo yang wajar; jangan mengarang angka klaim yang tidak ada di `projects.ts`.
Proyek tanpa entri tidak menampilkan bagian "Try it".

### Demo kustom (stateful)

Untuk demo yang lebih kaya dari blok generik (mis. kasir dengan keranjang dan laporan), buat komponen React di `src/components/demos/`, halaman khusus di `src/pages/projects/<slug>/demo.astro` (contoh: `/projects/mibebi/demo`, komponen dipasang dengan `client:load` di dalam bingkai ponsel), lalu daftarkan di `src/data/demos.ts` (key = slug proyek) supaya halaman proyek menampilkan kartu "Try it" yang menautkan ke demo. Demo kustom didahulukan dari mockup generik. Contoh: `MibebiDemo.tsx` (replika alur kasir Mibebi, gaya mengikuti app Flutter aslinya).
Aturan: replika dibuat dari data contoh, tanpa backend, tanpa kunci/API key, dan jangan menyalin kode atau data asli aplikasi klien. Beri catatan di UI bahwa ini demo.

## Menambah proyek

Tambahkan objek ke array `projects` di `src/data/projects.ts` (halaman `/projects/<slug>` dibuat otomatis).
