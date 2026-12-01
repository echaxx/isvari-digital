# Isvari Digital

Website Isvari Digital (HTML/CSS/JS statis), bahasa Indonesia + English.

Live: https://isvari.digital (Cloudflare Workers, deploy otomatis dari `main`)

- `index.html` — beranda
- `blog/` — daftar artikel (`index.html`) dan halaman artikel (`post.html?p=slug`)
- `studi-kasus/` — daftar studi kasus (`index.html`) dan detail (`detail.html?c=slug`)
- `content/posts/`, `content/cases/` — isi artikel & studi kasus (JSON), diedit lewat Pages CMS (https://app.pagescms.org, konfigurasi `.pages.yml`)
- `content-data.js` — dibuat otomatis dari `content/` dengan `npm run build` (jalan sendiri saat deploy)
- `content.js` — kategori, ikon, dan tampilan kartu
- `assets/img/` — gambar dummy (abstrak, tanpa foto manusia)
- `i18n.js` — teks Indonesia beranda
- `v1/`, `v2/` — pengalihan otomatis dari link lama

Buka `index.html` dengan Live Server untuk preview lokal.
