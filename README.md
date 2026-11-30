# Website Portofolio

Portofolio pribadi seorang software developer — dibangun dengan Next.js 16,
TypeScript, dan Tailwind CSS v4. Tema gelap obsidian dengan aksen violet lembut,
animasi scroll reveal, dan navigasi yang ramah keyboard.

## Stack

| Bagian | Teknologi |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router + Turbopack) |
| Bahasa | TypeScript |
| Styling | Tailwind CSS v4 |
| Lint | ESLint 9 (flat config) |
| Font | Geist via `next/font` |

## Menjalankan project

Butuh **Node.js 20.9+** (project ini dikembangkan di Node 26).

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Perintah

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Jalankan development server |
| `npm run build` | Build production |
| `npm run start` | Jalankan hasil build |
| `npm run lint` | Cek kode dengan ESLint |

## Struktur folder

```
src/
├── app/
│   ├── layout.tsx        # Root layout: font, metadata, skip link
│   ├── page.tsx          # Susunan seluruh section
│   └── globals.css       # Token tema, keyframes, utilitas kustom
├── components/
│   ├── Navbar.tsx        # Navigasi + scrollspy + menu mobile
│   ├── Footer.tsx
│   ├── ProjectCard.tsx   # Kartu proyek yang dapat dipakai ulang
│   ├── ProjectThumbnail.tsx
│   ├── Reveal.tsx        # Animasi scroll reveal (IntersectionObserver)
│   ├── SectionHeading.tsx
│   └── icons.tsx         # Ikon SVG inline, tanpa dependensi
├── sections/
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   └── Contact.tsx
├── data/                 # Semua konten terpusat di sini
│   ├── site.ts
│   ├── projects.ts
│   ├── skills.ts
│   └── experience.ts
└── lib/cn.ts             # Penggabung className
```

## Kustomisasi

Hampir semua konten berada di `src/data/`, jadi tidak perlu menyentuh komponen:

- **Identitas, tautan, dan tagline** → `src/data/site.ts`
  Isi `email` agar tombol "Kirim Email" otomatis muncul di bagian kontak.
- **Foto profil / galeri** → `public/gallery/` + `src/data/gallery.ts`
  Ganti `public/gallery/profile.jpg` untuk foto utama. Untuk menjadikannya
  galeri, tambahkan foto lain ke folder yang sama lalu daftarkan di
  `src/data/gallery.ts`. Rasio **4:5** (mis. 1200 × 1500 px), crop dari kepala
  sampai dada atau pinggang atas. Panah, titik navigasi, swipe, dan autoplay
  aktif otomatis saat ada lebih dari satu foto.
- **Proyek** → `src/data/projects.ts`
  Tautan demo/repo hanya dirender jika diisi, jadi tidak ada tombol mati.
- **Keahlian** → `src/data/skills.ts`
- **Timeline perjalanan** → `src/data/experience.ts`

Warna dan font diatur sebagai token di blok `@theme` pada
`src/app/globals.css`.

## Aksesibilitas

- Skip link ke konten utama.
- Semua section memakai `aria-labelledby` dan landmark yang tepat.
- Menu mobile memakai `aria-expanded`/`aria-controls`, bisa ditutup dengan
  `Escape`, dan tidak dapat difokuskan saat tersembunyi.
- Mendukung `prefers-reduced-motion`.
- Skor Lighthouse: Accessibility, Best Practices, dan SEO 100.

## Deploy

Paling mudah lewat [Vercel](https://vercel.com/new). Alternatif: `npm run build`
lalu jalankan `npm run start` di server sendiri.
