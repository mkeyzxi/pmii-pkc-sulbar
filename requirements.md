# System Requirements Document: Landing Page KOPRI PC PMII MAMUJU

## 1. Ringkasan Proyek
Membangun landing page informasi dan advokasi untuk Korps PMII Putri (KOPRI) Cabang Mamuju yang berfokus pada perlindungan perempuan dan anak. Website ini harus mencerminkan **keberanian, keamanan, dan profesionalisme**.

## 2. Tech Stack (Core Requirements)
Untuk mencapai performa maksimal dan skalabilitas, wajib menggunakan:
- **Framework:** React 18+ (Vite sebagai build tool, jangan gunakan CRA).
- **Language:** TypeScript (Strict mode untuk keamanan data).
- **Styling:** Tailwind CSS (Untuk manajemen warna spesifik `#1d376a` dan `#eecf1f`).
- **Animation:** Framer Motion (Optimasi hardware acceleration).
- **Icons:** Lucide React (Ringan dan konsisten).
- **Deployment:** Vercel atau Netlify (Edge functions untuk kecepatan akses).

## 3. Spesifikasi Fungsional (Konten Wajib)

### 3.1. Navigasi & Hero
- **Navigasi:** Sticky Header dengan teks "KOPRI PC PMII MAMUJU".
- **Slogan:** "LAWAN, SUARAKAN, PULIHKAN!" (Tipografi bold, kontras tinggi).
- **Intro:** Penjelasan mengenai ruang aman dan komitmen organisasi.

### 3.2. Section "SIAPA KAMI?"
- Deskripsi visi sebagai ruang perjuangan kader perempuan.
- **Poin Utama:**
  - Pendampingan hukum & psikologis.
  - Ruang aman bercerita.
  - Koneksi lembaga layanan.
  - Edukasi & Advokasi.
  - Solidaritas perempuan.

### 3.3. Section "APA YANG KAMI TAWARKAN?" (Emergency Hub)
- **Pengaduan Aman:**
  - Hotline (Direct WhatsApp/Call link).
  - Email Resmi: `kopripmiiberjaya@gmail.com` (Copy-to-clipboard feature).
  - Info alamat sekretariat (Integrasi Google Maps Lite).
- **Pendampingan Holistik:** Penjelasan layanan Hukum, Psikologis, dan Shelter.
- **Edukasi:** Sosialisasi dan Pelatihan.

### 3.4. Update & Keanggotaan
- **Berita/Katalog:** Grid sistem untuk artikel/berita terbaru.
- **Struktur Anggota:** Galeri foto pengurus dengan optimasi lazy loading.

## 4. Spesifikasi Non-Fungsional (Performance & Quality)

### 4.1. Kinerja (Performance)
- **Lighthouse Score:** Minimal 95 di semua kategori (Performance, Accessibility, Best Practices, SEO).
- **LCP (Largest Contentful Paint):** < 1.5 detik.
- **Asset Optimization:** Semua gambar wajib berformat `.webp` atau `.avif`. Ukuran gambar anggota maksimal 150KB.
- **Font:** Menggunakan font sistem atau self-hosted (jangan panggil Google Fonts via CDN untuk menghindari render-blocking).

### 4.2. Keamanan & Privasi (Integritas)
- **HTTPS/SSL:** Wajib (Non-negotiable).
- **Data Privacy:** Tidak menggunakan tracker pihak ketiga (FB Pixel/Google Analytics berlebihan) untuk menjaga privasi korban yang berkunjung.
- **Confidentiality Disclaimer:** Penempatan informasi jaminan kerahasiaan di setiap bagian pengaduan.

### 4.3. User Experience (UX) & Animasi
- **Responsive Design:** Mobile-first (Karena mayoritas korban mengakses via smartphone).
- **Scroll Reveal:** Elemen muncul saat di-scroll (Framer Motion `whileInView`).
- **Loading State:** Penggunaan Skeleton Screen untuk bagian berita dan foto anggota.

## 5. Panduan Visual (Design System)
- **Primary Color:** `#1d376a` (Deep Blue) - Digunakan untuk Navbar, Footer, dan Text Heading.
- **Secondary Color:** `#eecf1f` (Golden Yellow) - Digunakan untuk Call-to-Action (CTA), Tombol Hotline, dan aksen penting.
- **Contrast Ratio:** Pastikan rasio kontras teks memenuhi standar WCAG 2.1 untuk aksesibilitas.

## 6. Strategic Integrity (Catatan Penasihat)
Website ini adalah "wajah" dari rasa aman. Jika animasinya terlalu berat atau membingungkan, korban dalam kondisi panik akan sulit mencari tombol bantuan.
- **Prioritas Utama:** Tombol Hotline harus bisa diakses dalam 1 detik setelah halaman dimuat.
- **Prinsip:** Animasi digunakan untuk menenangkan dan mengarahkan, bukan untuk pamer teknologi.