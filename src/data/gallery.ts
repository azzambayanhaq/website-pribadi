/**
 * Daftar foto untuk galeri di hero.
 *
 * Menambah foto:
 * 1. Simpan file ke `public/gallery/` (mis. `public/gallery/02.jpg`)
 * 2. Tambahkan satu entri di bawah ini dengan `src` dan `alt`
 *
 * Urutan entri menentukan urutan tampil. Jumlah foto tidak dibatasi — jika
 * ada lebih dari satu, tombol panah, titik navigasi, dan swipe otomatis aktif.
 */
export type GalleryImage = {
  /** Path publik, diawali "/" — relatif terhadap folder `public/`. */
  src: string;
  /** Deskripsi singkat untuk pembaca layar. */
  alt: string;
};

export const gallery: GalleryImage[] = [
  {
    src: "/gallery/another-univers.jpg",
    alt: "Potret @azzambayanhaq, software developer",
  },
  {
    src: "/gallery/lebaran-bersama-istri.jpg",
    alt: "Berfoto bersama istri dengan latar perbukitan hijau",
  },
  {
    src: "/gallery/bahrul-ulum.jpg",
    alt: "Potret diri memakai kemeja batik di halaman gedung",
  },
  {
    src: "/gallery/meja-kerja.jpg",
    alt: "Meja kerja dengan dua monitor dan PC",
  },
];
