# Portofolio K3 & HSE — Ahmad Rizki Syah Putra, S.T.

Situs portofolio satu halaman (dark-only, tema **Smoked Obsidian**) untuk seorang
Ahli K3 Umum (AK3U) Kemenaker RI. Konten tersedia **bilingual** (`id` / `en`) dan
seluruh teks terpusat di satu berkas data.

- **Live:** https://porto-ahmad-rizki.vercel.app/
- **Stack:** Vite 6 · React 19 · TypeScript (strict) · Tailwind CSS v4 · motion · GSAP + Lenis · Embla Carousel
- **Deploy:** Vercel (konfigurasi di `vercel.json`)

## Menjalankan secara lokal

```bash
npm ci          # instal dependensi sesuai package-lock.json
npm run dev     # server pengembangan Vite
```

## Skrip

| Skrip | Kegunaan |
| --- | --- |
| `npm run dev` | Server pengembangan Vite |
| `npm run build` | Type-check (`tsc -b`) lalu build produksi ke `dist/` |
| `npm run preview` | Pratinjau hasil build produksi |
| `npm run lint` | ESLint (flat config) untuk seluruh `*.ts` / `*.tsx` |
| `npm run typecheck` | Type-check saja tanpa emit |
| `npm run test` | Unit test Vitest (sekali jalan) |
| `npm run test:watch` | Mode watch Vitest |

## Struktur

```
src/
├── App.tsx                     # Komposisi halaman + state lintas-seksi
├── main.tsx                    # Entry React
├── index.css                   # Tailwind v4 + token desain Smoked Obsidian
├── data/portfolioData.ts       # Sumber tunggal seluruh konten bilingual
├── lib/                        # Utilitas (cn, dsb.)
└── components/
    ├── Navbar.tsx              # Kapsul kaca navigasi + drawer mobile
    ├── Modals.tsx              # Contact, Resume, Command Palette, Case Study, Lightbox 4K
    ├── ui/                     # Primitif (glass surface, dock, lens, marquee, ticker)
    ├── bento/                  # Seksi besar: hero, kredensial, kapabilitas,
    │                           #   ToolsK3Showcase, CaseStudiesSection, endorsement, timeline
    └── reactbits/              # Komponen animasi (BlurText, SpotlightCard, Magnet)
```

### Pemuatan bertahap

`ToolsK3Showcase` dan seluruh modal dimuat lewat `React.lazy()` sehingga bundel awal
tidak ikut membawa simulator IBPR, lightbox 4K, maupun command palette.

## Aksesibilitas & SEO

- `<h1>` tunggal di hero (`#hero-heading`) dan struktur heading berurutan per seksi.
- Navigasi utama, brand, daftar kompetensi, tombol "kembali ke atas", dan CTA galeri
  berupa elemen `<a>` dengan `href` asli, sehingga bisa dibuka di tab baru, di-bookmark,
  dan dirayapi mesin pencari.
- Skip-link "Lewati ke konten utama" sebagai fokus pertama.
- `canonical`, kartu Open Graph/Twitter, serta **JSON-LD `Person`** (kredensial, keahlian,
  kontak) di `index.html`.
- Semua `<img>` memiliki `alt`, `width`/`height` eksplisit, dan `loading="lazy"`
  (kecuali avatar hero yang `eager`) untuk mencegah pergeseran tata letak (CLS).
- `prefers-reduced-motion` dihormati (Lenis dinonaktifkan, animasi dipendekkan) dan
  `:focus-visible` diberi outline kontras.

## Kualitas kode

- `tsconfig` memakai `strict`, `noUnusedLocals`, dan `noUnusedParameters`.
- ESLint flat config (`eslint.config.js`) mencakup aturan `react-hooks`.
- Unit test Vitest memverifikasi integritas konten bilingual, keunikan `id`, dan
  penurunan risiko pada skenario showcase (`src/data/portfolioData.test.ts`).
- GitHub Actions menjalankan lint → test → build pada setiap PR (`.github/workflows/ci.yml`).

## Konten

Semua teks, tautan, metrik, dan jalur gambar berada di `src/data/portfolioData.ts`.
Menambah studi kasus atau modul Tools K3 cukup dilakukan di berkas itu; tipe
TypeScript akan menandai bila ada terjemahan `id`/`en` yang belum lengkap.

Gambar sumber beresolusi tinggi disimpan di `public/images/` (galeri Tools K3 dalam
WebP 4K untuk desktop dan HD untuk mobile).

## Dokumentasi lapangan

Tiga foto lapangan asli disimpan sebagai WebP dua ukuran di `public/images/field/`
(1080 px dan 540 px) dan disajikan lewat `srcset` + `sizes`, lalu ditata sebagai bento
bertingkat di `src/components/bento/FieldGallery.tsx`:

| Berkas | Ukuran | Isi |
| --- | --- | --- |
| `01-inspection-checklist.webp` | 144 KB (1080 px) | Verifikasi checklist & dokumen izin kerja |
| `02-site-patrol.webp` | 302 KB (1080 px) | Patroli area plant & observasi bahaya |
| `03-hse-officer.webp` | 189 KB (1080 px) | Identifikasi personel K3 di area kerja |

Total galeri ≈ 928 KB, turun dari 8,2 MB PNG asli (≈ 89%). Setiap kartu membuka pemirsa
layar penuh yang sama dengan galeri Tools K3 (`ImageLightbox4KModal`), mendukung
`Escape`, panah kiri/kanan, dan pembesaran 100% → 150% → 210%.
