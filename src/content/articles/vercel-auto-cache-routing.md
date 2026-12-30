---
title: "Biaya AI Membengkak? Vercel Menjaga Cache Saat Routing"
description: "Auto Routing Vercel memilih model sambil memperhitungkan cache percakapan. Pelajari batas beta dan cara menguji biaya per tugas."
lang: id
date: 2026-12-30
tags: ["Vercel","AI Gateway","Model Routing","Prompt Cache"]
cover: "/articles/vercel-auto-cache-routing.webp"
coverAlt: "Ilustrasi pengembang memeriksa jalur permintaan AI dan tumpukan konteks tersimpan pada monitor."
relatedProjects: []
relatedArticles: ["claude-auto-router-biaya-kualitas","gemini-4-cache-token-2027"]
links:
  - label: "Pengumuman Vercel, 26 Desember 2026"
    href: "https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway"
  - label: "Dokumentasi Auto Routing AI Gateway"
    href: "https://vercel.com/docs/ai-gateway/models-and-providers/auto-routing"
draft: false
---

Ketika agen AI mengulang konteks proyek pada setiap giliran, biaya pemrosesan dapat bertambah walau pertanyaan terakhir singkat. Memindahkan permintaan ke model yang lebih murah juga bisa memaksa sistem memproses ulang konteks yang sebelumnya tersimpan di cache. Pada 26 Desember 2026, [Vercel mengumumkan beta publik Auto Routing](https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway) untuk menangani pemilihan model dengan mempertimbangkan keadaan cache.

## Bagaimana permintaan dipilih?

Aplikasi mengirim permintaan teks melalui ID `vercel/auto`. Menurut pengumuman Vercel, model keputusan `vercel/decision` menilai permintaan dalam empat tingkat kesulitan, yaitu Light, Standard, Advanced, dan Frontier. Gateway menyaring model yang tidak memenuhi batas konteks atau aturan tim, kemudian memberi peringkat berdasarkan kemampuan dan perkiraan harga yang memperhitungkan cache.

Model keputusan tidak menulis jawaban bagi pengguna. Model terpilih mengerjakan permintaan tersebut. Pemisahan ini membuat peninjau perlu membedakan biaya pemilihan model dari biaya jawaban. Vercel menyatakan tidak ada biaya tambahan khusus routing, tetapi pemanggilan model keputusan, jika terjadi, tetap dikenai tarif token standar.

## Mengapa cache memengaruhi perpindahan?

Dalam percakapan panjang, prefiks yang sama dapat digunakan kembali oleh penyedia. Memindahkan percakapan ketika cache masih hangat dapat menambah pemrosesan masukan. Vercel menjelaskan bahwa sesi dan hasil pemanggilan alat dapat tetap diarahkan ke model serta penyedia yang sama. Setelah cache kedaluwarsa, permintaan berikutnya dapat dinilai ulang terhadap pilihan yang memenuhi syarat.

[Ulasan router Claude](/articles/claude-auto-router-biaya-kualitas) membahas cara membandingkan pilihan model dengan hasil pekerjaan. Untuk Gateway, [contoh perhitungan biaya cache Gemini](/articles/gemini-4-cache-token-2027) membantu memisahkan biaya konteks tetap dari pertanyaan yang berubah. Tarif dan aturan cache tiap penyedia dapat berbeda, sehingga angka dari contoh tersebut tidak otomatis berlaku pada Vercel.

## Uji sebelum mengubah jalur produksi

Menurut [dokumentasi Vercel](https://vercel.com/docs/ai-gateway/models-and-providers/auto-routing), model yang melayani permintaan dan informasi routing dapat diperiksa melalui metadata atau log Gateway. Fitur masih dalam beta publik, dan daftar model dapat berubah.

Mulai dengan sampel tugas yang mewakili percakapan pendek, panjang, dan penggunaan alat. Catat model terpilih, biaya total, waktu respons, serta hasil yang diterima peninjau. Bandingkan biaya per tugas yang selesai dengan jalur model tetap. Hasil uji tersebut membantu tim menentukan kapan routing otomatis layak dipakai dan kapan kontrol model eksplisit masih diperlukan.
