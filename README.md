# PT Bayu Bagus Bakery

Website profil perusahaan resmi untuk **PT Bayu Bagus Bakery**, produsen roti keluarga asal Baron, Nganjuk sejak 1995. Dirancang ringan, responsif lintas perangkat (desktop, tablet, dan ponsel), serta memakai dokumentasi asli fasilitas produksi.

## Teknologi

- **Runtime & Package Manager**: Bun
- **Build Tool**: Vite 5
- **Bahasa**: TypeScript (Vanilla ES Modules)
- **Styling**: Tailwind CSS v4 + CSS Custom Properties

## Struktur Proyek

```text
BayuBagusBakery/
├── index.html                   # Dokumen utama, metadata SEO, dan struktur seksi
├── package.json                 # Skrip pengembangan dan dependensi
├── tsconfig.json                # Konfigurasi TypeScript strict
├── vercel.json                  # Security headers & cache policy Vercel
├── vite.config.ts               # Konfigurasi Vite + Tailwind v4
├── public/
│   ├── favicon.svg              # Ikon tab vektor
│   ├── robots.txt
│   ├── sitemap.xml
│   └── assets/
│       ├── logo.webp            # Logo merek
│       └── factory/             # Dokumentasi asli pabrik (WebP & klip MP4)
└── src/
    ├── main.ts                  # Entry point aplikasi
    ├── modules/
    │   ├── hero-crossfade.ts    # Transisi halus foto hero (jeda saat tab tidak aktif)
    │   ├── media-embeds.ts      # Lazy-load video YouTube & peta lokasi saat diklik
    │   ├── navigation.ts        # Menu seluler aksesibel
    │   └── reveal.ts            # Animasi masuk seksi berbasis IntersectionObserver
    └── styles/
        └── main.css             # Token tipografi, warna, layout, dan gerak
```

## Menjalankan Secara Lokal

Pastikan [Bun](https://bun.sh) sudah terpasang.

```bash
# Pasang dependensi
bun install

# Jalankan server pengembangan
bun run dev

# Cek tipe TypeScript
bun run typecheck

# Bangun versi produksi ke folder dist/
bun run build

# Pratinjau hasil build produksi
bun run preview
```

## Memperbarui Aset & Konten

- **Foto Pabrik / Produk**: Simpan gambar baru berformat `.webp` ke `public/assets/factory/`, lalu perbarui atribut `src`, `width`, `height`, dan `alt` di `index.html`.
- **Lini Produk & Profil**: Sunting teks langsung di `index.html`.

## Lisensi

Lihat berkas [LICENSE](LICENSE).
