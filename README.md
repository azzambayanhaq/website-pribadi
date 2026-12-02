# Website Portofolio

Portofolio pribadi seorang software developer — dibangun dengan Next.js 16,
React 19, TypeScript, dan Tailwind CSS v4. Tema "Teal Ocean" dengan mode terang
dan gelap, latar hujan kode Matrix, serta navigasi yang ramah keyboard.

Situs produksi: <https://nicedream.vercel.app>

## Stack

| Bagian | Teknologi |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) — App Router, Turbopack, Cache Components |
| UI | React 19 |
| Bahasa | TypeScript |
| Styling | Tailwind CSS v4 (`@theme` + `@tailwindcss/turbopack`) |
| Komentar pengunjung | [Supabase](https://supabase.com) (`@supabase/supabase-js`) |
| Lint | ESLint 9 (flat config, `eslint-config-next`) |
| Font | Geist & Geist Mono via `next/font` |

## Menjalankan project

Butuh **Node.js 20.9+** (project ini dikembangkan di Node 26).

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Jalankan development server |
| `npm run build` | Build production |
| `npm run start` | Jalankan hasil build |
| `npm run lint` | Cek kode dengan ESLint |

## Variabel lingkungan

Buat file `.env.local` di root project (sudah masuk `.gitignore`, jangan
di-commit). Keduanya opsional — tanpa isi yang benar, situs tetap jalan dan
hanya formulir komentar yang menampilkan pesan "Formulir belum tersambung".

```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxxxxx
```

| Variabel | Fungsi |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL Supabase, harus diawali `https://` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key (aman dipakai di browser karena dilindungi RLS) |

Karena diawali `NEXT_PUBLIC_`, nilainya dibaca **saat build**, bukan saat
runtime. Setelah mengubahnya di Vercel, lakukan redeploy.

## Menyiapkan Supabase

Formulir "Kritik dan Saran" di `/contact` memakai tabel `public.feedback`.

1. Buat project di Supabase.
2. Buka **SQL Editor**, tempel dan jalankan isi [`supabase/feedback.sql`](supabase/feedback.sql).
   Skrip itu membuat tabel, mengaktifkan Row Level Security, dan dua policy:
   - pengunjung hanya bisa **membaca** komentar dengan `approved = true`;
   - pengunjung hanya bisa **mengirim** komentar dengan `approved = false`.
3. Salin **Project URL** dan **publishable key** ke `.env.local`, lalu ke
   Environment Variables project Vercel.
4. **Moderasi manual:** buka **Table Editor → feedback**, ubah kolom
   `approved` menjadi `true` untuk menampilkan komentar. Tidak ada panel admin.

Kolom tabel: `id`, `name` (maks. 40 karakter, boleh kosong), `message`
(1–1000 karakter), `approved`, `created_at`.

> Catatan keamanan: belum ada rate limit atau captcha pada policy insert.
> Spam bisa masuk ke database, tetapi tidak tampil sebelum disetujui.

## Halaman

| Rute | Isi |
| --- | --- |
| `/` | Hero + galeri foto. Di layar < `md`, semua section ditumpuk di bawah hero |
| `/about` | Latar belakang, fokus, dan cara kerja |
| `/projects` | Kartu proyek + galeri screenshot |
| `/skills` | Kelompok keahlian dan alat |
| `/journey` | Timeline perjalanan belajar |
| `/contact` | WhatsApp, Instagram + QR, dan formulir kritik & saran |

Di desktop, beranda sengaja hanya menampilkan hero; section lain punya halaman
sendiri dan diakses lewat navbar. Di mobile, semua section tetap ada di beranda
agar bisa digulir dalam satu alur.

`robots.txt` dan `sitemap.xml` dibuat otomatis dari `src/app/robots.ts` dan
`src/app/sitemap.ts`, memakai `site.url`.

## Struktur folder

```text
src/
├── app/
│   ├── layout.tsx          # Root layout: font, metadata, Navbar, Footer, latar
│   ├── page.tsx            # Beranda: Hero (+ semua section di layar kecil)
│   ├── globals.css         # Token @theme, tema terang, animasi, utilitas
│   ├── about/page.tsx
│   ├── projects/page.tsx
│   ├── skills/page.tsx
│   ├── journey/page.tsx
│   ├── contact/page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── Navbar.tsx          # Navigasi halaman, menu mobile, tombol tema, progress bar
│   ├── Footer.tsx
│   ├── MatrixRain.tsx      # Latar hujan kode (canvas) + lapisan awan mode terang
│   ├── PhotoGallery.tsx    # Galeri: panah, titik, swipe, keyboard, autoplay
│   ├── ProjectCard.tsx     # Kartu proyek
│   ├── ProjectThumbnail.tsx
│   ├── Feedback.tsx        # Formulir + daftar komentar (Supabase)
│   ├── Reveal.tsx          # Animasi scroll reveal (IntersectionObserver)
│   ├── SectionHeading.tsx
│   └── icons.tsx           # Ikon SVG inline, tanpa dependensi
├── sections/               # Tiap halaman merender satu section
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   └── Contact.tsx
├── data/                   # Semua konten terpusat di sini
│   ├── site.ts             # Identitas, sosial, WhatsApp, URL produksi, navItems
│   ├── gallery.ts          # Foto galeri hero
│   ├── projects.ts         # Proyek + screenshot
│   ├── skills.ts
│   └── experience.ts
└── lib/
    ├── cn.ts               # Penggabung className
    └── supabase.ts         # Klien Supabase (null jika env kosong/tidak valid)

public/
├── gallery/                # Foto hero
├── projects/<slug>/        # Screenshot proyek (.webp)
└── contact/instagram-qr.png

supabase/feedback.sql       # Skema tabel + policy RLS
```

## Kustomisasi

Hampir semua konten berada di `src/data/`, jadi tidak perlu menyentuh komponen.

### Identitas dan tautan — `src/data/site.ts`

Nama, peran, lokasi, status ketersediaan, GitHub, Instagram, WhatsApp, URL
produksi, dan `navItems`. `email` sengaja dibiarkan kosong; selama kosong,
tombol email di bagian kontak tidak dirender. Nomor WhatsApp ditulis dalam
format lokal (`08…`) dan otomatis diubah menjadi tautan `wa.me/62…`.

### Galeri hero — `src/data/gallery.ts` + `public/gallery/`

1. Simpan foto ke `public/gallery/` (huruf kecil, tanda hubung, tanpa spasi).
2. Tambah satu entri `{ src, alt }` di `src/data/gallery.ts`.
3. Urutan entri menentukan urutan tampil; foto pertama adalah yang muncul duluan.

Wadah galeri berasio **4:5** dan memakai `object-cover`, jadi rasio lain akan
terpotong. Ukuran yang disarankan: 1200 × 1500 px, di bawah ±250 KB. Panah,
titik navigasi, swipe, dan autoplay aktif otomatis saat ada lebih dari satu
foto. Autoplay berhenti saat kursor/fokus di galeri, tab tidak terlihat, atau
pengunjung memakai `prefers-reduced-motion`.

### Proyek — `src/data/projects.ts` + `public/projects/<slug>/`

Setiap proyek punya `title`, `category`, `year`, `summary`, `description`,
`stack`, `accent`, dan opsional `highlights`, `liveUrl`, `repoUrl`, `featured`,
serta `images`. Tombol demo/repo hanya dirender jika URL diisi, jadi tidak ada
tombol mati. Jika `images` berisi lebih dari satu screenshot, panah dan titik
navigasi muncul otomatis; autoplay dimatikan di kartu proyek.

### Keahlian dan perjalanan

- `src/data/skills.ts` — kelompok keahlian (`skillGroups`).
- `src/data/experience.ts` — timeline (`timeline`), urut dari terbaru.

### Tema dan warna — `src/app/globals.css`

Palet gelap ada di blok `@theme`, palet terang di `html[data-theme="light"]`.
Ubah satu nilai di sana untuk mengganti warna seluruh situs, termasuk warna
hujan Matrix (`--color-matrix-primary`, `--color-matrix-secondary`).

Tema awal selalu gelap. Pilihan pengunjung disimpan di `localStorage` dengan
kunci `nice-dream-theme` dan dipulihkan oleh `Navbar.tsx`. Di mode terang,
canvas hujan disembunyikan dan diganti lapisan awan dekoratif.

### Latar hujan kode — `src/components/MatrixRain.tsx`

Parameter di bagian atas file:

| Konstanta | Arti |
| --- | --- |
| `CHARACTERS` | Kumpulan karakter yang dijatuhkan |
| `FONT_SIZE` | Tinggi huruf sekaligus jarak baris (px) |
| `COLUMN_DENSITY` | Jarak kolom; makin besar makin rapat |
| `FALL_SPEED` | Kecepatan dalam **baris per detik** (bukan per frame) |
| `TRAIL_ROWS` | Panjang jejak tiap tetesan |
| `OPACITY` | Opasitas ekor tetesan |
| `TARGET_FPS` | Batas frame (30 fps) agar layar 120/144 Hz tidak boros |

Hujan berhenti saat mode terang, tab tidak terlihat, atau pengunjung meminta
animasi dikurangi (saat itu hanya satu frame statis yang digambar).

## Aksesibilitas

- Skip link ke konten utama, semua section memakai `aria-labelledby`.
- Menu mobile memakai `aria-expanded`/`aria-controls`, bisa ditutup dengan
  `Escape`, dan tidak dapat difokuskan saat tersembunyi.
- Galeri bisa dioperasikan dengan tombol panah kiri/kanan, swipe di layar
  sentuh, dan tombol titik navigasi.
- `prefers-reduced-motion` mematikan reveal, animasi float, hujan Matrix, dan
  smooth scroll.
- Pesan status formulir memakai `role="status"`.

## Deploy

Paling mudah lewat Vercel: impor repo GitHub, tambahkan dua variabel Supabase
di **Project Settings → Environment Variables**, lalu deploy. Setiap push ke
`main` akan otomatis menghasilkan deployment baru.

Alternatif: `npm run build` lalu `npm run start` di server sendiri.

## Catatan

- Konten situs ditulis dalam Bahasa Indonesia dan sengaja tidak memuat proyek,
  pengalaman, atau angka yang tidak nyata.
- Komentar pengunjung dimoderasi manual lewat dashboard Supabase.
- `next.config.ts` mengaktifkan Cache Components, partial prefetching, dan
  header keamanan dasar (`X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy`).
