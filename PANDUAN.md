# 📖 Panduan Lengkap Website Meeva Jaya Qurban

## 🎯 Apa yang Sudah Dibuat?

Website lengkap untuk penjualan domba qurban dengan fitur:

### ✅ Halaman Publik (Customer)
1. **Hero Section** - Banner utama dengan call-to-action
2. **Katalog Domba** - Galeri produk dengan foto, detail, dan harga
3. **Filter Produk** - Filter berdasarkan jenis, status, dan range harga
4. **WhatsApp Integration** - Tombol pesan otomatis dengan pre-filled message
5. **Tentang Kami** - Profil peternakan dan keunggulan
6. **Testimoni** - Review pelanggan dengan rating bintang
7. **FAQ** - Pertanyaan umum dan jawaban
8. **Footer** - Informasi kontak lengkap
9. **Responsive** - Tampilan sempurna di HP dan Desktop

### ✅ Panel Admin
1. **Login Aman** - Autentikasi dengan password
2. **Kelola Domba** - Tambah, edit, hapus produk domba
3. **Kelola Testimoni** - Tambah, edit, hapus testimoni
4. **Pengaturan Website** - Edit judul, teks, kontak
5. **Ganti Password** - Ubah password admin
6. **Real-time Update** - Perubahan langsung terlihat di website

## 🚀 Cara Menjalankan di Komputer

### 1. Jalankan Development Server

```bash
npm run dev
```

Buka browser: http://localhost:3000

### 2. Login Admin

- URL: http://localhost:3000/admin
- Password default: `admin123`

⚠️ **PENTING**: Ganti password setelah login pertama!

## 📱 Panduan Penggunaan Admin

### A. Kelola Produk Domba

1. Login ke admin panel
2. Klik tab "Produk Domba"
3. Klik "Tambah Domba" untuk produk baru

#### Form Tambah/Edit Domba:
- **Nama Domba**: Contoh: "Domba Garut Premium A1"
- **Jenis/Ras**: Garut, Merino, Texel, dll
- **Bobot**: Dalam kilogram (contoh: 45)
- **Umur**: Contoh: "Sudah Poel (2 tahun)"
- **Jenis Kelamin**: Jantan atau Betina
- **Harga**: Dalam Rupiah (contoh: 4500000)
- **Status**: Tersedia / Dipesan / Terjual
- **URL Gambar**: Link foto domba (lihat cara upload gambar di bawah)
- **Deskripsi**: Info lengkap tentang domba

4. Klik "Simpan"
5. Domba langsung muncul di website utama!

#### Edit/Hapus Domba:
- Klik tombol "Edit" untuk mengubah data
- Klik tombol "Hapus" untuk menghapus (konfirmasi dulu)

### B. Kelola Testimoni

1. Klik tab "Testimoni"
2. Klik "Tambah Testimoni"

#### Form Testimoni:
- **Nama Pelanggan**: Contoh: "Bapak Ahmad"
- **Tanggal**: Contoh: "15 Juli 2025"
- **URL Gambar**: Foto customer (opsional)
- **Testimoni**: Review dari customer

3. Klik "Simpan"

### C. Pengaturan Website

1. Klik tab "Pengaturan"
2. Ubah informasi yang diinginkan:
   - Nama website
   - Judul hero section
   - Subtitle
   - Teks tentang kami
   - Nomor WhatsApp (format: 628123456789)
   - Email
   - Alamat
   - Logo URL

3. Klik "Simpan Pengaturan"

### D. Ganti Password

1. Di tab "Pengaturan", scroll ke bawah
2. Masukkan password baru (minimal 6 karakter)
3. Klik "Ubah Password"

## 📸 Cara Upload Gambar

Ada beberapa cara untuk menambahkan gambar:

### Cara 1: Upload ke Cloudinary (RECOMMENDED - Gratis)

1. Daftar di https://cloudinary.com (GRATIS)
2. Login ke dashboard
3. Upload foto domba
4. Klik foto → Copy URL
5. Paste URL ke form admin

Contoh URL: `https://res.cloudinary.com/your-cloud/image/upload/domba-1.jpg`

### Cara 2: Upload ke ImgBB (Gratis & Mudah)

1. Buka https://imgbb.com
2. Upload foto (tanpa perlu daftar)
3. Copy "Direct Link"
4. Paste ke form admin

### Cara 3: Simpan di Folder Public (Jika Deploy ke Vercel)

1. Upload foto ke folder `/public/images/`
2. Commit dan push ke GitHub
3. Di form admin, gunakan path: `/images/nama-file.jpg`

## 🌐 Deploy ke Internet (Vercel)

### Metode 1: Via GitHub (RECOMMENDED)

#### Step 1: Upload ke GitHub

1. Buat repository baru di GitHub
2. Buka terminal di folder project
3. Jalankan:

```bash
git init
git add .
git commit -m "Website Meeva Jaya Qurban"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO-NAME.git
git push -u origin main
```

#### Step 2: Deploy di Vercel

1. Buka https://vercel.com
2. Login dengan akun GitHub
3. Klik "Add New Project"
4. Pilih repository Anda
5. Klik "Deploy"
6. Tunggu 2-3 menit
7. Website ONLINE! 🎉

### Metode 2: Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

## 🔧 Setelah Deploy

### 1. Update Nomor WhatsApp
- Login admin → Tab Pengaturan
- Update nomor WhatsApp Anda
- Format: `628123456789` (pakai 62, tanpa 0)

### 2. Ganti Password Admin
- Login dengan password default `admin123`
- Tab Pengaturan → Ubah Password
- Simpan password baru dengan aman!

### 3. Upload Foto Domba Asli
- Gunakan Cloudinary atau ImgBB
- Update semua foto domba di admin
- Pastikan foto jelas dan berkualitas

### 4. Update Data Domba
- Edit/hapus domba contoh
- Tambah domba sesuai stok Anda
- Update harga dan detail

### 5. Update Testimoni
- Hapus testimoni contoh
- Tambah testimoni pelanggan asli
- Minta izin untuk pakai nama dan review

## 📞 Integrasi WhatsApp

### Format Nomor WhatsApp

✅ BENAR: `628123456789`
❌ SALAH: `08123456789`
❌ SALAH: `+62 812 3456 789`

### Pesan Otomatis

Ketika customer klik "Pesan via WhatsApp", pesan otomatis akan terisi:

```
Halo, saya tertarik dengan domba berikut:

Nama: Domba Garut Premium A1
Jenis: Garut
Bobot: 45 kg
Harga: Rp 4.500.000

Mohon info lebih lanjut.
```

Anda tinggal balas chat dari customer!

## 🎨 Kustomisasi Warna

Edit file `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    DEFAULT: "#FCD34D", // Warna kuning utama
    dark: "#F59E0B",    // Warna kuning gelap
  },
}
```

Ganti kode warna sesuai keinginan, lalu:

```bash
npm run build
vercel --prod
```

## 💾 Data Disimpan Dimana?

Saat ini data disimpan di **localStorage** browser:
- Data produk domba
- Data testimoni  
- Pengaturan website
- Password admin

### Upgrade ke Database (Opsional)

Untuk production serius, disarankan pakai database:

**Pilihan Database Gratis:**
1. **Vercel Postgres** - Terintegrasi langsung
2. **Supabase** - Mudah, dokumentasi lengkap
3. **MongoDB Atlas** - NoSQL, gratis 512MB
4. **PlanetScale** - MySQL compatible

## 🔒 Keamanan

### Password Default
Password default: `admin123`

⚠️ **WAJIB DIGANTI** setelah deploy!

### Backup Data

Data tersimpan di browser. Untuk backup:

1. Buka website → F12 (Developer Tools)
2. Console → Ketik: `localStorage`
3. Copy semua data
4. Simpan di file text

## 📊 SEO & Google

### Setup Google Search Console

1. Verifikasi website di Google Search Console
2. Submit sitemap: `https://domain-anda.com/sitemap.xml`
3. Request indexing

### Keywords Penting

Sudah dioptimasi untuk keyword:
- domba qurban
- jual domba qurban
- domba garut
- domba merino
- qurban 2027
- hewan qurban

## 🆘 Troubleshooting

### Website Tidak Bisa Dibuka

1. Cek apakah `npm run dev` jalan
2. Pastikan port 3000 tidak dipakai aplikasi lain
3. Restart terminal dan coba lagi

### Admin Tidak Bisa Login

1. Cek password (default: `admin123`)
2. Clear browser cache
3. Coba browser lain (Chrome/Firefox)

### Gambar Tidak Muncul

1. Pastikan URL gambar benar
2. Cek apakah gambar bisa dibuka di tab baru
3. Gunakan Cloudinary untuk hosting gambar

### Filter Tidak Bekerja

1. Refresh halaman (F5)
2. Clear browser cache
3. Coba browser lain

### Perubahan Admin Tidak Muncul

1. Refresh halaman utama (F5)
2. Clear cache browser
3. Logout dan login ulang

## 📚 Resources

### Dokumentasi
- Next.js: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Vercel: https://vercel.com/docs

### Upload Gambar
- Cloudinary: https://cloudinary.com
- ImgBB: https://imgbb.com

### Domain
- Niagahoster: https://niagahoster.co.id
- Rumahweb: https://rumahweb.com

## 💡 Tips Sukses

### 1. Foto Berkualitas
- Gunakan kamera bagus
- Foto dari berbagai sudut
- Lighting yang baik
- Background bersih

### 2. Deskripsi Jelas
- Sebutkan kondisi kesehatan
- Jelaskan umur dengan detail
- Cantumkan sertifikat jika ada
- Jaminan yang diberikan

### 3. Harga Kompetitif
- Riset harga kompetitor
- Transparansi biaya tambahan
- Tawarkan paket hemat

### 4. Respon Cepat
- Balas chat WhatsApp maksimal 1 jam
- Siapkan FAQ untuk pertanyaan umum
- Berikan info lengkap

### 5. Update Rutin
- Update status domba (tersedia/terjual)
- Tambah testimoni baru
- Posting artikel/tips qurban

## 🎉 Siap Jualan!

Website Anda sudah siap! Yang perlu dilakukan:

1. ✅ Deploy ke Vercel
2. ✅ Ganti password admin
3. ✅ Update nomor WhatsApp
4. ✅ Upload foto domba asli
5. ✅ Update data domba
6. ✅ Promosi di social media
7. ✅ Mulai jualan! 🚀

---

**Butuh bantuan?**
- Buka issue di GitHub
- Email: support@domain-anda.com
- WhatsApp: +62812345678

**Sukses untuk bisnis Anda!** 🐑✨
