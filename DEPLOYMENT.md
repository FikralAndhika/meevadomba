# Panduan Deploy ke Vercel

## Metode 1: Deploy via GitHub (Recommended)

### Langkah 1: Push ke GitHub

1. Buat repository baru di GitHub
2. Jalankan command berikut:

```bash
git init
git add .
git commit -m "Initial commit: Meeva Jaya Qurban website"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO-NAME.git
git push -u origin main
```

### Langkah 2: Deploy di Vercel

1. Buka [vercel.com](https://vercel.com)
2. Login dengan akun GitHub
3. Klik "Add New Project"
4. Import repository GitHub Anda
5. Configure project:
   - Framework Preset: **Next.js**
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)
6. Klik "Deploy"
7. Tunggu beberapa menit hingga deployment selesai
8. Website Anda sudah live! 🎉

### Langkah 3: Setup Domain (Opsional)

1. Di dashboard Vercel, pilih project Anda
2. Pergi ke tab "Settings" → "Domains"
3. Tambahkan domain custom Anda
4. Ikuti instruksi untuk update DNS records

## Metode 2: Deploy via Vercel CLI

### Langkah 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Langkah 2: Login ke Vercel

```bash
vercel login
```

### Langkah 3: Deploy

```bash
# Deploy ke preview URL
vercel

# Deploy ke production
vercel --prod
```

## Metode 3: Deploy Manual (Drag & Drop)

1. Build project terlebih dahulu:

```bash
npm run build
```

2. Buka [vercel.com](https://vercel.com)
3. Drag & drop folder project Anda
4. Tunggu hingga selesai

## Setelah Deploy

### 1. Ubah Password Admin

- Buka `https://your-domain.com/admin`
- Login dengan password default: `admin123`
- Pergi ke tab "Pengaturan"
- Ubah password admin segera!

### 2. Update Nomor WhatsApp

- Di tab "Pengaturan", update nomor WhatsApp Anda
- Format: `628123456789` (dengan kode negara 62)

### 3. Upload Gambar Domba

Ada beberapa cara upload gambar:

#### Opsi A: Vercel Blob Storage (Recommended)

1. Install package:
```bash
npm install @vercel/blob
```

2. Setup di Vercel dashboard
3. Update kode untuk menggunakan Vercel Blob

#### Opsi B: Cloudinary (Gratis & Mudah)

1. Buat akun di [cloudinary.com](https://cloudinary.com)
2. Upload gambar domba
3. Copy URL gambar
4. Paste URL di admin panel

#### Opsi C: GitHub/Public Folder

1. Upload gambar ke folder `/public/images/`
2. Commit dan push ke GitHub
3. Vercel akan auto-deploy
4. Update URL di admin: `/images/nama-file.jpg`

### 4. Update Data Domba

- Login ke admin panel
- Tambah/edit data domba sesuai stok Anda
- Update harga, bobot, dan detail lainnya

### 5. Setup Google Analytics (Opsional)

1. Buat property di Google Analytics
2. Tambahkan tracking code di `app/layout.tsx`

### 6. Setup SEO

1. Update metadata di `app/layout.tsx`
2. Tambahkan keywords sesuai target market
3. Submit sitemap ke Google Search Console

## Environment Variables (Jika Diperlukan)

Jika menggunakan external services, tambahkan environment variables:

1. Di Vercel dashboard → Settings → Environment Variables
2. Tambahkan variable yang diperlukan:
   - Database credentials
   - API keys
   - Dll

## Custom Domain

### Setup DNS untuk Domain Anda

1. Di registrar domain (Niagahoster, Rumahweb, dll)
2. Tambahkan A Record:
   - Type: `A`
   - Name: `@`
   - Value: `76.76.21.21`

3. Tambahkan CNAME:
   - Type: `CNAME`
   - Name: `www`
   - Value: `cname.vercel-dns.com`

4. Tunggu propagasi DNS (hingga 24 jam)

## Monitoring & Analytics

### 1. Vercel Analytics (Built-in)

- Otomatis aktif setelah deploy
- Lihat di tab "Analytics" di dashboard

### 2. Performance Monitoring

- Pergi ke tab "Speed Insights"
- Monitor Core Web Vitals

### 3. Error Tracking

- Check tab "Logs" untuk error
- Setup Sentry untuk advanced error tracking

## Troubleshooting

### Build Error

```bash
# Test build locally terlebih dahulu
npm run build

# Jika error, fix dan commit lagi
```

### Deployment Failed

- Check build logs di Vercel
- Pastikan semua dependencies terinstall
- Verifikasi environment variables

### Website Blank/Error 500

- Check console browser untuk error
- Verifikasi semua file ada
- Clear cache dan reload

## Update Website

### Auto-Deploy (dengan GitHub)

1. Edit kode
2. Commit dan push:

```bash
git add .
git commit -m "Update feature X"
git push
```

3. Vercel otomatis deploy!

### Manual Deploy

```bash
vercel --prod
```

## Backup Data

Data tersimpan di localStorage browser. Untuk backup:

1. Export data dari browser:
   - Buka Console (F12)
   - Ketik: `localStorage`
   - Copy semua data

2. Upgrade ke database untuk data persistence

## Support

Jika ada masalah saat deploy:
- Dokumentasi Vercel: [vercel.com/docs](https://vercel.com/docs)
- Next.js Docs: [nextjs.org/docs](https://nextjs.org/docs)
- Stack Overflow
- GitHub Issues

---

Selamat! Website Anda sudah online 🚀
