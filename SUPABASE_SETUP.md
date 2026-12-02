# Supabase Setup Guide - Meeva Jaya Qurban

## ✅ Langkah-langkah Setup

### 1. Jalankan SQL Schema di Supabase

1. Buka dashboard Supabase Anda: https://supabase.com/dashboard
2. Pilih project Anda (skdwvaerpfibdkohsaei)
3. Klik menu **SQL Editor** di sidebar kiri
4. Klik tombol **New Query**
5. Copy seluruh isi file `supabase/schema.sql`
6. Paste ke SQL Editor
7. Klik tombol **Run** (atau tekan Ctrl+Enter)
8. Tunggu sampai selesai. Anda harus melihat pesan "Success. No rows returned"

### 2. Verifikasi Tables Sudah Dibuat

1. Di Supabase Dashboard, klik menu **Table Editor**
2. Pastikan tables berikut sudah ada:
   - sheep
   - customers
   - transactions
   - payments
   - site_settings
   - testimonials

### 3. (Opsional) Migrasi Data dari localStorage

Jika Anda sudah punya data di localStorage (domba, testimoni, settings):

1. Buka website Anda (http://localhost:3000)
2. Buka Browser Console (F12 → Console tab)
3. Jalankan command ini:
   ```javascript
   import('/lib/migrate-to-supabase.js').then(m => m.migrateToSupabase())
   ```
4. Tunggu sampai selesai. Anda akan melihat log migrasi
5. Check di Supabase Table Editor apakah data sudah masuk

**CATATAN:** Jika import error, bisa manual:
1. Export data localStorage: Copy value dari Application → Local Storage
2. Manual insert ke Supabase via Table Editor

### 4. Jalankan Development Server

```bash
npm run dev
```

Buka http://localhost:3000

### 5. Test Fungsi Admin

1. Login ke admin: http://localhost:3000/admin (password: admin123)
2. Test tambah domba baru dengan upload foto
3. Test edit/hapus domba
4. Test tambah testimoni
5. Test ubah settings website
6. Refresh halaman, data harus tetap ada (dari Supabase, bukan localStorage)

## 🔧 Environment Variables

File `.env.local` sudah dikonfigurasi dengan:

```
NEXT_PUBLIC_SUPABASE_URL=https://skdwvaerpfibdkohsaei.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 📊 Database Schema

### Tables:

1. **sheep** - Data domba/produk
   - Menyimpan nama, breed, berat, harga jual, harga modal, status, foto (array), dll
   - Status: Tersedia, DP, Lunas, Terjual, Sudah Kirim

2. **customers** - Data pelanggan
   - Nama, phone, email, address, notes, tags
   - Total purchases dan total spent (auto-update dari transactions)

3. **transactions** - Transaksi penjualan
   - Link ke sheep dan customer
   - Harga jual, modal, laba (auto-calculated)
   - Payment status: Belum Bayar, DP, Cicilan, Lunas
   - Delivery status: Belum Kirim, Dijadwalkan, Dalam Perjalanan, Sudah Kirim

4. **payments** - Riwayat pembayaran cicilan
   - Link ke transaction
   - Amount, payment method, date, notes

5. **site_settings** - Pengaturan website
   - Nama site, logo, WhatsApp, email, hero text, about text

6. **testimonials** - Testimoni pelanggan
   - Nama, foto, text, rating (1-5), date

### Security (Row Level Security - RLS):

- **Public dapat:** 
  - Lihat domba yang statusnya "Tersedia"
  - Lihat testimonials
  - Lihat site_settings

- **Admin (authenticated) dapat:**
  - CRUD semua data

## 🚀 Fitur yang Sudah Tersedia

✅ Supabase client setup
✅ Database schema dengan RLS policies
✅ CRUD domba dengan multi-image upload (5MB max per file)
✅ CRUD testimonials
✅ Update site settings
✅ Admin authentication (localStorage-based)
✅ Image gallery slider
✅ Inline editing di homepage (admin mode)

## 📝 Fitur yang Akan Ditambahkan

Tahap selanjutnya:
- [ ] Manajemen transaksi (tab baru di admin dashboard)
- [ ] Manajemen customer database
- [ ] Payment tracking (DP/cicilan/lunas)
- [ ] Dashboard finansial (omzet, laba, piutang)
- [ ] Charts & reports
- [ ] Export data ke Excel/PDF

## ❓ Troubleshooting

### Error: "Missing Supabase environment variables"
- Pastikan file `.env.local` ada di root project
- Restart dev server: `npm run dev`

### Error saat insert/update data
- Check browser console untuk error details
- Verifikasi RLS policies sudah aktif di Supabase
- Pastikan SQL schema sudah dijalankan dengan benar

### Data tidak muncul
- Check Supabase Table Editor apakah data ada
- Check browser console untuk errors
- Reload halaman (Ctrl+R)

### Image upload error
- Max 5MB per file
- Format yang didukung: JPG, PNG, GIF, WebP
- Jika file terlalu besar, compress dulu

## 📞 Support

Jika ada kendala, check:
1. Browser Console (F12) untuk error messages
2. Supabase Dashboard → Logs untuk server errors
3. Network tab untuk HTTP request failures
