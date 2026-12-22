---
title: "Dua Bahasa di Label HalalMate. Mana yang Belum Terbaca?"
description: "Cara menguji kelengkapan panel bahasa pada pemindaian HalalMate sebelum memakai teks hasil OCR untuk meninjau kemasan."
lang: id
date: 2026-12-22
tags: ["HalalMate","OCR","Label Multibahasa"]
cover: "/articles/halalmate-label-dua-bahasa.webp"
coverAlt: "Tim toko meninjau kemasan dan catatan di dekat rak produk."
relatedProjects: ["halalmate"]
relatedArticles: ["halalmate-uji-urutan-teks-ocr","halalmate-bukti-berbeda-saat-belanja"]
links:
  - label: "Proyek HalalMate"
    href: "https://www.daffaraihan.my.id/projects/halalmate"
draft: false
---

Kemasan impor menampilkan daftar bahan dalam dua bahasa. Pembeli memotret bagian yang paling mudah dibaca dan mendapat teks yang tampak utuh. Panel bahasa lain ternyata memuat baris tambahan yang belum masuk foto. Dalam situasi ini, teks yang rapi belum cukup untuk menunjukkan bahwa seluruh informasi telah diperiksa.

[HalalMate](/projects/halalmate) mendokumentasikan penggunaan OCR dan AI untuk membantu membaca label makanan. Skenario berikut memberi cara menguji kelengkapan panel. Pengujian ini dapat dilakukan dengan label sintetis tanpa menyimpulkan apakah suatu produk memenuhi persyaratan tertentu.

## Ukur kelengkapan per panel

Dalam **simulasi**, siapkan satu label dengan dua panel, masing-masing berisi empat baris teks. Cetak satu versi berupa dua panel yang utuh dan satu versi dengan baris tambahan pada panel kedua sengaja tertutup. Jika hasil berisi empat dari empat baris pada panel pertama dan tiga dari empat pada panel kedua, cakupan pada contoh itu adalah tujuh dari delapan baris. Asumsinya, setiap baris dapat ditelusuri ke posisi asalnya dan baris yang tertutup memang tidak tersedia pada gambar. Angka contoh ini menggambarkan cakupan input yang bisa ditinjau, tanpa mengukur kinerja HalalMate.

[Uji urutan teks dari label kemasan](/articles/halalmate-uji-urutan-teks-ocr) membahas bagaimana posisi teks menjaga konteks. Pada label dwibahasa, pisahkan juga hasil menurut panel. Dua frasa yang tampak sepadan bisa sebenarnya berasal dari bagian yang berbeda, misalnya petunjuk simpan dan daftar bahan.

## Bantu pembeli memeriksa bagian yang kurang

Saat meninjau hasil dengan pengguna, tanyakan bagian mana yang akan mereka foto ulang. Jika keduanya tampak lengkap, minta mereka menemukan nama produk dan judul komposisi di tiap panel sebelum membaca isi. [Panduan memeriksa bukti saat belanja](/articles/halalmate-bukti-berbeda-saat-belanja) memberi konteks tambahan untuk menentukan informasi apa yang perlu diperiksa.

Untuk pengujian berikutnya, mulai dari satu label dwibahasa dengan satu baris sengaja tidak terlihat. Catat apakah peserta menyadari celah itu dan mengambil foto tambahan. Temuan tersebut dapat dipakai untuk merancang petunjuk pemindaian yang membantu pembeli mengenali batas informasi yang tersedia.
