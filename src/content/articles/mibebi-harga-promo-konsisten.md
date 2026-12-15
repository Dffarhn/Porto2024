---
title: "Mibebi: Menjaga Harga Promo Konsisten sampai Bayar"
description: "Simak cara demo Mibebi menghitung harga promo per item dan cara mengeceknya dari katalog hingga ringkasan pembayaran."
lang: id
date: 2026-12-15
tags: ["Mibebi","POS","Harga Promo"]
cover: "/articles/mibebi-harga-promo-konsisten.webp"
coverAlt: "Kasir dan pemilik kedai meninjau harga pada layar kasir."
relatedProjects: ["mibebi"]
relatedArticles: ["mibebi-koreksi-keranjang","mibebi-pos-kafe-operasional"]
links:
  - label: "Demo Mibebi"
    href: "https://www.daffaraihan.my.id/projects/mibebi/demo"
draft: false
---

Pelanggan melihat harga promosi pada menu, kemudian memesan dua gelas. Saat sampai ke pembayaran, ia ingin tahu apakah potongan yang sama masih berlaku. Pada [demo Mibebi](/projects/mibebi/demo), beberapa menu contoh memiliki persentase diskon. Harga setelah diskon ditampilkan di katalog dan dipakai untuk menghitung nilai baris serta subtotal. Ini memberi contoh bagaimana sebuah angka perlu tetap konsisten saat pesanan berpindah layar.

## Mulai dari satu contoh yang dapat dihitung manual

Di data demo, Matcha Latte berharga Rp24.000 dengan diskon 15 persen. Harga satuannya menjadi Rp20.400. Untuk dua gelas, nilai barisnya Rp40.800. Masukkan dua gelas dan bandingkan angka pada katalog, baris keranjang, serta subtotal. Skenario ini memakai harga contoh dan tidak menyatakan harga produk di kedai nyata.

Perhitungan demo membulatkan harga satuan setelah diskon ke rupiah sebelum mengalikannya dengan jumlah. Pada contoh di atas hasilnya sudah bulat. Untuk mengevaluasi sistem serupa, sertakan juga harga contoh yang menghasilkan pecahan. Menjelaskan aturan pembulatan terlebih dahulu membantu tim mengetahui hasil mana yang harus diperiksa.

## Uji saat item biasa dan promo bercampur

Tambahkan satu item tanpa diskon. Catat nilai dua baris secara terpisah, lalu jumlahkan. Setelah itu ubah jumlah item promo dan pastikan item biasa tetap pada nilai yang sama. [Pembahasan koreksi keranjang](/articles/mibebi-koreksi-keranjang) menjelaskan tahap mengubah pesanan. Dalam pengujian ini, fokusnya adalah apakah perubahan jumlah mempertahankan aturan harga yang benar.

## Periksa angka yang dibaca pada pembayaran

Buka ringkasan pembayaran dan cocokkan totalnya dengan subtotal yang sudah diperiksa. Jika kasir perlu menjelaskan selisih kepada pelanggan, nilai satuan dan jumlah memberi titik awal untuk penelusuran. [Alur kasir Mibebi](/articles/mibebi-pos-kafe-operasional) memberi konteks tentang perjalanan transaksi. Pemeriksaan promo memperjelas satu bagian dari perjalanan itu: angka yang disetujui di awal perlu dapat dijelaskan ulang saat pelanggan membayar. Contoh ini menguji perilaku demo dan tidak mencakup penumpukan diskon atau aturan promosi produksi.
