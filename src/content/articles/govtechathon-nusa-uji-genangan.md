---
title: "GovTechAthon 2026: Menguji Deteksi Genangan NUSA"
description: "NUSA dari Semarang menang di GovTechAthon 2026. Ini cara menilai rancangan deteksi genangan berbasis CCTV sebelum dipakai petugas."
lang: id
date: 2026-12-16
tags: ["GovTechAthon", "Semarang", "Deteksi Genangan", "Teknologi Indonesia"]
cover: "/articles/govtechathon-nusa-uji-genangan.webp"
coverAlt: "Dua petugas kota meninjau rekaman CCTV jalan yang tergenang saat hujan."
relatedProjects: []
relatedArticles: ["komdigi-grid-engine-pemetaan-infrastruktur", "splp-perlinsos-integrasi-data-pemerintah"]
links:
  - label: "Siaran pers Awarding Day Pemprov DKI Jakarta"
    href: "https://www.jakarta.go.id/siaran-pers/7304-SP-HMS-12-2026"
  - label: "Daftar pemenang di Berita Jakarta"
    href: "https://www.beritajakarta.id/read/157500/ini-10-tim-peraih-penghargaan-govtechathon-2026"
draft: false
---

Pada 15 Desember 2026, Pemerintah Provinsi DKI Jakarta menggelar Awarding Day GovTechAthon 2026 di Balai Kota dan [menerbitkan siaran pers pada hari yang sama](https://www.jakarta.go.id/siaran-pers/7304-SP-HMS-12-2026). Kompetisi ini mempertemukan aparatur sipil negara dari berbagai daerah untuk mengembangkan gagasan layanan digital. Salah satu dari lima pemenang kategori Winner adalah tim Nusa SMG dari Kota Semarang. [Liputan Berita Jakarta tentang para pemenang](https://www.beritajakarta.id/read/157500/ini-10-tim-peraih-penghargaan-govtechathon-2026) menjelaskan bahwa NUSA memanfaatkan CCTV untuk mendeteksi potensi genangan.

Penghargaan memberi alasan untuk melihat lebih jauh desainnya. Siaran pers juga menyebut pendampingan berlanjut setelah pengumuman. Pertanyaan berikut masuk akal untuk tahap pengembangan menuju penggunaan operasional.

## Kamera perlu diuji pada kondisi yang membingungkan

Susun tiga kelompok rekaman dengan penilaian lapangan yang dapat diperiksa: genangan, permukaan basah tanpa genangan, dan gambar yang terlalu buruk untuk dinilai. Masukkan kondisi seperti hujan malam, silau lampu kendaraan, serta lensa yang buram atau kamera yang terputus. Waktu dan titik pantau perlu dicatat agar kejadian di layar dapat dibandingkan dengan laporan petugas.

Pisahkan peringatan keliru dari kejadian yang terlewat. Yang pertama menambah antrean bagi petugas, sementara yang kedua bisa menghilangkan kesempatan untuk mengecek lokasi lebih awal. Kamera mati perlu tampil sebagai status tersendiri. Ketika kamera tidak mengirim gambar, petugas harus tahu bahwa kondisi jalan di titik itu belum dapat dinilai. Pertanyaan tentang cakupan titik ini juga muncul dalam [pemetaan kebutuhan infrastruktur digital](/articles/komdigi-grid-engine-pemetaan-infrastruktur).

## Ukur perjalanan dari sinyal ke tindak lanjut

Sebuah peringatan bisa ditinjau dari informasi yang menyertainya: lokasi, waktu pengamatan, dan cuplikan untuk diperiksa. Pada pengujian berikutnya, catat siapa yang menerima sinyal dan berapa lama sampai statusnya bisa dikonfirmasi. Tentukan juga cara menutup peringatan ganda jika satu genangan terlihat dari beberapa kamera.

[Pengalaman integrasi layanan pemerintah pada SPLP Perlinsos](/articles/splp-perlinsos-integrasi-data-pemerintah) memberi pertanyaan terkait: siapa yang bertanggung jawab terhadap data saat berpindah antarsistem? Untuk NUSA, alur itu berawal dari kamera dan berakhir pada keputusan petugas. Pengujian yang mengikuti seluruh alur dapat menunjukkan bagian mana yang menghemat waktu dan bagian mana yang masih membutuhkan verifikasi manual.
