/**
 * Potret utama di hero.
 *
 * Mengganti foto:
 * 1. Simpan file ke `public/gallery/` (huruf kecil, tanda hubung, tanpa spasi).
 * 2. Perbarui `src` dan kedua versi `alt` di bawah ini.
 * 3. Jaga rasio mendekati persegi (disarankan 1200 × 1200 px, di bawah ±250 KB)
 *    karena bingkai hero berbentuk lingkaran dan memakai `object-cover`.
 */
export type GalleryImage = {
  /** Path publik, diawali "/" — relatif terhadap folder `public/`. */
  src: string;
  /** Deskripsi singkat untuk pembaca layar. */
  alt: string;
  /** Versi Inggris dari `alt`. */
  altEn: string;
};

export const portrait: GalleryImage = {
  src: "/gallery/azzam-crossed-arms.jpg",
  alt: "Potret Muhammad Azzam Bayaanul Haq dengan tangan terlipat, kemeja navy, dan latar biru keabuan",
  altEn:
    "Portrait of Muhammad Azzam Bayaanul Haq with arms crossed, wearing a navy shirt against a blue-gray background",
};
