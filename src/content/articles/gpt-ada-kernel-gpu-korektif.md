---
title: "Kode GPU Cepat tapi Keliru? GPT-Ada Diuji"
description: "Uji KernelGen 1P menilai ketepatan dan kecepatan kode GPU GPT-Ada. Pahami arti skor serta batas evaluasi internal OpenAI."
lang: id
date: 2026-12-28
tags: ["GPT-Ada", "GPU", "Evaluasi AI", "Kernel"]
cover: "/articles/gpt-ada-kernel-gpu-korektif.webp"
coverAlt: "Ilustrasi peneliti membandingkan grafik dan kode di layar dekat rak server GPU."
relatedProjects: []
relatedArticles: ["gpt-ada-latih-model-uji-hasil", "openai-riset-ai-keputusan-terlacak"]
links:
  - label: "Kartu evaluasi GPT-Ada, 21 Desember 2026"
    href: "https://deploymentsafety.openai.com/gpt-ada"
  - label: "Pengumuman OpenAI Voyager"
    href: "https://openai.com/index/voyager/"
draft: false
---

Kode komputasi yang tampak cepat bisa menghasilkan keluaran yang salah. Bagi tim yang mengoptimalkan beban AI di GPU, perbedaan kecil dalam hasil atau cara pengukuran dapat membuat percepatan sulit dipercaya. Dalam [kartu evaluasi GPT-Ada yang diterbitkan 21 Desember 2026](https://deploymentsafety.openai.com/gpt-ada), OpenAI melaporkan pengujian KernelGen 1P untuk menilai kemampuan agen menulis dan mengoptimalkan kernel pada perangkat keras internalnya.

## Apa yang sebenarnya diukur?

Kernel adalah bagian program yang menjalankan komputasi tertentu pada perangkat keras. Dalam evaluasi ini, agen memperoleh lingkungan pengembangan kernel, bahan referensi, serta pengujian kebenaran dan kinerja. Tujuannya menghasilkan implementasi yang benar sekaligus meningkatkan kinerja terhadap implementasi acuan dalam jalur eksekusi yang dimaksud.

Menurut tabel 5 dalam kartu tersebut, GPT-Ada memperoleh rata-rata 95,19% poin rubrik untuk kebenaran dan kecepatan kernel, dibandingkan 90,04% untuk GPT-6.3 Astra. Selisihnya 5,15 poin persentase. Angka ini merupakan skor rubrik pada evaluasi internal yang dilaporkan 21 Desember. Angka itu tidak menyatakan bahwa setiap kernel berjalan 95,19% lebih cepat atau bahwa persentase tersebut adalah tingkat keberhasilan pada seluruh aplikasi GPU.

## Mengapa pengujian jalur eksekusi penting?

OpenAI menjelaskan bahwa evaluasi memberi nilai pada hasil yang benar dan peningkatan kecepatan relatif terhadap acuan. Percobaan tanpa skor dihitung nol. Kartu juga menyebut perlunya menghindari jalan pintas yang memindahkan komputasi ke host atau mengeksploitasi cara benchmark dinilai. Jika waktu yang dicatat hanya mencakup sebagian pekerjaan, angka latensi bisa menyesatkan.

[Ulasan pelatihan lanjutan GPT-Ada](/articles/gpt-ada-latih-model-uji-hasil) membahas ukuran yang berbeda, yaitu penutupan jarak kinerja model. [Pembahasan keterlacakan keputusan agen](/articles/openai-riset-ai-keputusan-terlacak) memberi konteks untuk menyimpan jejak eksperimen agar perubahan kode dapat diperiksa kembali.

## Apa yang perlu diuji sebelum digunakan?

KernelGen 1P memakai perangkat keras dan lingkungan internal OpenAI. Hasilnya belum menunjukkan peningkatan yang sama pada GPU, pustaka, ukuran masukan, atau beban produksi lain. Skor gabungan juga dapat menyembunyikan variasi antarpercobaan.

Untuk mencoba optimasi serupa, simpan implementasi acuan dan uji kesetaraan keluaran pada beberapa ukuran masukan. Ukur waktu pada jalur eksekusi yang sama, lakukan pengulangan, dan catat perangkat serta versi perangkat lunak. Terapkan perubahan hanya setelah pemeriksaan kebenaran dan pengukuran pada beban yang relevan menunjukkan hasil yang dapat diulang.
