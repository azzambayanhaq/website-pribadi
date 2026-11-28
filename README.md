# Website Portofolio

Website portofolio pribadi — kumpulan proyek, tulisan, dan pengalaman.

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
└── app/
    ├── layout.tsx    # Root layout (font, metadata, provider global)
    ├── page.tsx      # Halaman utama "/"
    └── globals.css   # Tailwind + variabel tema
public/               # Aset statis (gambar, ikon, dsb.)
```

## Konvensi

- **Server Component secara default.** Tambahkan `"use client"` hanya saat butuh state, event handler, atau API browser.
- **Styling pakai utility Tailwind.** Buat komponen kecil di `src/components/` kalau markup mulai berulang.
- **Metadata per halaman** lewat `export const metadata` di file `page.tsx`.
- **Jangan commit** file `.env*` — sudah masuk `.gitignore`.

## Deploy

Paling mudah lewat [Vercel](https://vercel.com/new). Alternatif: `npm run build` lalu jalankan `npm run start` di server sendiri.
