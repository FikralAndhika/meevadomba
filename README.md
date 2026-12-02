# 🐐 Meeva Jaya Qurban - Website Penjualan Domba Qurban

Website modern dan lengkap untuk penjualan domba qurban dengan panel admin yang mudah digunakan.

![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwind-css)

## ✨ Demo

**Homepage:** Katalog domba dengan filter dan integrasi WhatsApp  
**Admin Panel:** Dashboard lengkap untuk kelola produk dan konten

## 🚀 Fitur Utama

### Halaman Publik
- **Hero Section** - Banner menarik dengan call-to-action
- **Katalog Domba** - Tampilan grid dengan foto, detail lengkap, dan harga
- **Filter Produk** - Filter berdasarkan jenis, status, dan harga
- **Integrasi WhatsApp** - Tombol pesan langsung ke WhatsApp dengan pesan otomatis
- **Tentang Kami** - Informasi peternakan dan jaminan kualitas
- **Testimoni** - Review pelanggan dengan rating bintang
- **FAQ** - Pertanyaan umum seputar qurban
- **Responsive Design** - Tampilan optimal di semua perangkat

### Panel Admin
- **Login Aman** - Password terenkripsi dengan session management
- **Kelola Produk Domba** - Tambah, edit, hapus domba dengan mudah
- **Kelola Testimoni** - Tambah, edit, hapus testimoni pelanggan
- **Pengaturan Website** - Ubah judul, teks, kontak, dan informasi website
- **Ubah Password** - Ganti password admin kapan saja

## 📦 Teknologi

- **Next.js 15** - React framework untuk production
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Styling modern dan responsive
- **Lucide React** - Icon library
- **LocalStorage** - Data persistence (bisa diganti dengan database)

## 🛠️ Instalasi

1. Clone repository ini
2. Install dependencies:

```bash
npm install
```

3. Jalankan development server:

```bash
npm run dev
```

4. Buka [http://localhost:3000](http://localhost:3000)

## 📝 Default Login Admin

- **URL**: `/admin`
- **Password**: `admin123`

**Penting**: Segera ubah password setelah login pertama kali!

## 🌐 Deploy ke Vercel

1. Push code ke GitHub repository
2. Buka [Vercel](https://vercel.com)
3. Import repository Anda
4. Klik "Deploy"

Atau gunakan Vercel CLI:

```bash
npm install -g vercel
vercel
```

## 📱 Penggunaan

### Untuk Pelanggan
1. Buka website
2. Lihat katalog domba
3. Filter sesuai kebutuhan
4. Klik "Pesan via WhatsApp" pada domba pilihan
5. Chat akan otomatis terbuka dengan detail domba

### Untuk Admin
1. Login di `/admin`
2. Kelola produk domba di tab "Produk Domba"
3. Kelola testimoni di tab "Testimoni"
4. Ubah pengaturan website di tab "Pengaturan"
5. Semua perubahan langsung tersimpan

## 🎨 Kustomisasi

### Mengubah Warna Tema
Edit file `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    DEFAULT: "#FCD34D", // Warna kuning
    dark: "#F59E0B",
  },
}
```

### Menambah Data Domba Default
Edit file `lib/data.ts` pada array `sheepData`

### Mengubah Nomor WhatsApp
Login ke admin → Tab Pengaturan → Ubah Nomor WhatsApp

## 📂 Struktur Folder

```
├── app/
│   ├── admin/           # Halaman admin
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Halaman utama
│   └── globals.css      # Global styles
├── components/          # React components
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── ProductSection.tsx
│   ├── SheepCard.tsx
│   ├── AboutSection.tsx
│   ├── TestimonialSection.tsx
│   ├── FAQSection.tsx
│   └── Footer.tsx
├── lib/
│   ├── data.ts         # Data types dan default data
│   ├── storage.ts      # LocalStorage helpers
│   └── utils.ts        # Helper functions
└── public/             # Static assets
```

## 🔒 Keamanan

- Password admin disimpan di localStorage (untuk production, gunakan database dan enkripsi)
- Session-based authentication
- Input validation pada semua form
- XSS protection dengan React

## 🚀 Upgrade ke Database (Opsional)

Untuk production, disarankan menggunakan database seperti:
- **Vercel Postgres** - Terintegrasi dengan Vercel
- **Supabase** - Open source Firebase alternative
- **MongoDB Atlas** - NoSQL database
- **PlanetScale** - MySQL compatible

## 📞 Support

Jika ada pertanyaan atau butuh bantuan:
- Email: info@meevajayaqurban.com
- WhatsApp: +62812345678

## 📄 License

MIT License - Bebas digunakan untuk keperluan komersial

---

Dibuat dengan ❤️ untuk Meeva Jaya Qurban
