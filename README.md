# indxgams 🎮

Website download game Android bertema **hitam-merah** dengan sentuhan **liquid glass** dan animasi smooth, dibuat oleh [hangxn](https://github.com/hangxn).

🌐 **Live:** https://hangxn.github.io/indxgams/

## Fitur

- 🖤❤️ Tema hitam-merah, permukaan kaca buram (liquid glass), latar aurora bergerak
- 🔍 Pencarian & filter kategori game
- 🏆 Top Chart game Android populer
- ❤️ Favorit (tersimpan di browser) & detail game model bottom-sheet
- ⭐ Rating & jumlah unduhan dari Google Play
- 📱 Dock navigasi bawah, responsif untuk HP dan desktop
- 🔐 Panel Admin / Panel Privasi bersandi untuk pemilik situs

## Katalog

Mobile Legends, PUBG Mobile, Genshin Impact, Free Fire MAX, Roblox, COD Mobile Garena, eFootball, Honkai: Star Rail, Clash of Clans, dan Wuthering Waves.

Semua tombol **Download** menuju halaman Google Play resmi masing-masing game — situs ini tidak menyimpan file APK. Link download dari `games.json` divalidasi hanya boleh ke `play.google.com`.

## Upload game baru (khusus pemilik)

Katalog membaca file [`games.json`](games.json) di root repo dan menggabungkannya dengan katalog bawaan: game baru tampil berdampingan, entri dengan `id`/nama yang sama menimpa entri bawaan. Hanya pemilik repo (akun GitHub hangxn) yang bisa mengubah file itu, jadi pengunjung tidak bisa menambah game.

Cara menambah game:

1. Buka situs live, ketuk ikon gembok **Admin**, masukkan sandi Panel Privasi.
2. Isi form game (nama, kategori, link Google Play, dll) — panel membuatkan snippet JSON siap salin.
3. Ketuk **Edit games.json di GitHub**, login sebagai hangxn, tempel snippet-nya ke dalam array, lalu commit.

Format per game (wajib: `name`, `downloadUrl` ke Google Play):

```json
{
  "name": "Arena Breakout",
  "category": "FPS",
  "rating": "4,2",
  "downloads": "10 jt+",
  "size": "1,8 GB",
  "description": "…",
  "downloadUrl": "https://play.google.com/store/apps/details?id=…"
}
```

## Teknologi

HTML, CSS, dan JavaScript di `index.html`, gambar di folder `assets/`, katalog tambahan di `games.json`, di-hosting dengan GitHub Pages.

## Fitur lanjutan

- 🔎 Pencarian fuzzy + pencarian terakhir, sort rating/unduhan/nama/ukuran
- 🌟 Pilihan Hari Ini, rail Sedang Tren, Terakhir Dilihat
- ⚖️ Bandingkan 2 game berdampingan, bagikan/salin link, game serupa
- 📲 PWA: bisa di-install, tetap jalan offline (service worker)
- ⌨️ Pintasan keyboard: `/` cari, `Esc` tutup, panah navigasi katalog
- 🛡️ CSP ketat (script hanya dari file sendiri), panel privasi dengan jeda setelah 5x sandi salah + kunci otomatis
