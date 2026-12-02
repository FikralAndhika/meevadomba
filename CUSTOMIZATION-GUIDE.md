# 🎨 Panduan Kustomisasi Website

## 1. 🌈 Mengubah Warna Tema

### Warna Primary (Kuning)

Edit file `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    DEFAULT: "#FCD34D", // Ganti dengan kode warna Anda
    dark: "#F59E0B",    // Versi lebih gelap
  },
}
```

**Contoh Warna Lain:**
- Hijau: `#10B981` dan `#059669`
- Biru: `#3B82F6` dan `#2563EB`
- Merah: `#EF4444` dan `#DC2626`
- Ungu: `#8B5CF6` dan `#7C3AED`

**Tool Pilih Warna:**
- https://tailwindcss.com/docs/customizing-colors
- https://colorhunt.co
- https://coolors.co

### Warna Background & Text

Edit `app/globals.css`:

```css
body {
  background-color: #ffffff; /* Background utama */
  color: #1f2937; /* Warna teks */
}
```

## 2. 🖼️ Mengganti Logo & Favicon

### Logo Website

**Opsi 1: Pakai Emoji** (Current)
- Edit `components/Header.tsx`
- Baris 23: Ganti emoji `🐐`

**Opsi 2: Pakai Gambar**
1. Upload logo ke Cloudinary/ImgBB
2. Edit `components/Header.tsx`:

```tsx
<Image 
  src="https://your-logo-url.jpg"
  alt="Logo"
  width={48}
  height={48}
  className="rounded-lg"
/>
```

### Favicon

1. Generate favicon di https://favicon.io
2. Download favicon.ico
3. Replace file `app/favicon.ico`

## 3. ✏️ Mengubah Teks Default

### Judul & Subtitle Hero

**Via Admin Panel:**
1. Login admin → Tab Pengaturan
2. Edit "Judul Hero" dan "Subtitle Hero"
3. Simpan

**Via Code:**
Edit `lib/data.ts`, bagian `defaultSiteSettings`:

```typescript
heroTitle: 'Judul Baru Anda',
heroSubtitle: 'Subtitle baru Anda',
```

### Teks About Us

**Via Admin:** Tab Pengaturan → Teks Tentang Kami

**Via Code:** Edit `defaultSiteSettings.aboutText`

### FAQ Questions

Edit `components/FAQSection.tsx`, array `faqs`:

```typescript
const faqs: FAQItem[] = [
  {
    question: 'Pertanyaan Anda?',
    answer: 'Jawaban Anda.'
  },
  // Tambah lebih banyak...
];
```

## 4. 🎯 Menambah/Mengurangi Fitur

### Tambah Filter Baru di Katalog

Edit `components/ProductSection.tsx`:

```typescript
// Tambah state baru
const [newFilter, setNewFilter] = useState<string>('All');

// Tambah logic filter
if (newFilter !== 'All') {
  filtered = filtered.filter(s => s.newProperty === newFilter);
}

// Tambah select di JSX
<select value={newFilter} onChange={(e) => setNewFilter(e.target.value)}>
  <option>All</option>
  <option>Value 1</option>
</select>
```

### Tambah Field Baru di Data Domba

1. Edit interface di `lib/data.ts`:

```typescript
export interface Sheep {
  // ... existing fields
  newField: string; // Tambah field baru
}
```

2. Update `sheepData` default
3. Update form di `app/admin/dashboard/page.tsx`
4. Update tampilan di `components/SheepCard.tsx`

### Hapus Section

Untuk menghapus section (misalnya Testimoni):

Edit `app/page.tsx`, hapus baris:

```tsx
<TestimonialSection /> // Hapus ini
```

## 5. 📱 Customisasi Layout

### Ubah Grid Columns

Edit `components/ProductSection.tsx`:

```tsx
{/* Current: 1-2-3 columns */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

{/* Jadi 1-3-4 columns */}
<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
```

### Ubah Container Width

Edit semua `container` classes:

```tsx
{/* Current: container mx-auto px-4 */}
<div className="container mx-auto px-4">

{/* Jadi lebih lebar */}
<div className="max-w-7xl mx-auto px-4">

{/* Atau full width */}
<div className="w-full px-4">
```

### Ubah Padding/Spacing

```tsx
{/* Current */}
<section className="py-16">

{/* Lebih besar */}
<section className="py-24">

{/* Lebih kecil */}
<section className="py-8">
```

## 6. 🔤 Mengganti Font

### Pakai Google Font

Edit `app/layout.tsx`:

```typescript
import { Poppins } from 'next/font/google';

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '600', '700']
});

// Di return JSX:
<body className={poppins.className}>{children}</body>
```

**Font Populer:**
- Poppins - Modern & clean
- Roboto - Professional
- Inter - Readable
- Montserrat - Bold & stylish

### Pakai Custom Font

1. Download font file (.woff2)
2. Simpan di `public/fonts/`
3. Edit `app/globals.css`:

```css
@font-face {
  font-family: 'CustomFont';
  src: url('/fonts/custom.woff2') format('woff2');
}

body {
  font-family: 'CustomFont', sans-serif;
}
```

## 7. 🖼️ Customisasi Card Design

### Rounded Corners

Edit `components/SheepCard.tsx`:

```tsx
{/* Current */}
<div className="rounded-xl">

{/* Lebih rounded */}
<div className="rounded-2xl">

{/* Square */}
<div className="rounded-none">
```

### Shadow

```tsx
{/* Current */}
<div className="shadow-lg">

{/* Lebih halus */}
<div className="shadow-md">

{/* Lebih dramatis */}
<div className="shadow-2xl">
```

### Border

```tsx
{/* Tambah border */}
<div className="border-2 border-primary">
```

## 8. 🎭 Animasi & Transitions

### Hover Effects

Edit component yang ingin ditambah animasi:

```tsx
{/* Scale on hover */}
<div className="transition-transform hover:scale-105">

{/* Shadow on hover */}
<div className="transition-shadow hover:shadow-2xl">

{/* Background color change */}
<button className="transition-colors hover:bg-primary-dark">
```

### Loading Animation

Tambah di button:

```tsx
<button className="relative">
  {loading && (
    <span className="absolute inset-0 flex items-center justify-center">
      <span className="animate-spin">⏳</span>
    </span>
  )}
  Submit
</button>
```

## 9. 📊 Menambah Analytics

### Google Analytics

1. Buat property di Google Analytics
2. Copy Measurement ID
3. Edit `app/layout.tsx`:

```tsx
<head>
  <script async src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}></script>
  <script dangerouslySetInnerHTML={{
    __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-XXXXXXXXXX');
    `
  }} />
</head>
```

### Facebook Pixel

Similar dengan Google Analytics, tambah script di `layout.tsx`

## 10. 🌐 Multi-Language Support

### Setup i18n (International)

1. Install package:
```bash
npm install next-intl
```

2. Buat folder translations:
```
├── messages/
│   ├── id.json
│   └── en.json
```

3. Configure Next.js untuk i18n

**Contoh messages/id.json:**
```json
{
  "hero.title": "Domba Qurban Berkualitas",
  "hero.subtitle": "Terpercaya & Amanah"
}
```

## 11. 🔔 Notifikasi Push (Advanced)

### Setup Firebase Cloud Messaging

1. Create Firebase project
2. Install firebase:
```bash
npm install firebase
```

3. Configure FCM di `lib/firebase.ts`
4. Request notification permission
5. Handle incoming messages

## 12. 💳 Integrasi Payment Gateway

### Midtrans (Recommended untuk Indonesia)

1. Daftar di https://midtrans.com
2. Install Snap:
```bash
npm install midtrans-client
```

3. Create payment button di `components/SheepCard.tsx`:

```typescript
const handlePayment = () => {
  window.snap.pay('TRANSACTION_TOKEN', {
    onSuccess: (result) => {
      console.log('success', result);
    },
    onPending: (result) => {
      console.log('pending', result);
    },
    onError: (result) => {
      console.log('error', result);
    }
  });
};
```

### Xendit
Similar process dengan Midtrans

## 13. 📸 Upload Gambar Langsung

### Setup Cloudinary Upload Widget

1. Daftar di Cloudinary
2. Install package:
```bash
npm install next-cloudinary
```

3. Di admin panel:

```tsx
import { CldUploadWidget } from 'next-cloudinary';

<CldUploadWidget uploadPreset="your_preset">
  {({ open }) => (
    <button onClick={() => open()}>
      Upload Foto
    </button>
  )}
</CldUploadWidget>
```

## 14. 🎨 Theme Switcher (Dark Mode)

### Setup Dark Mode

1. Edit `tailwind.config.ts`:

```typescript
module.exports = {
  darkMode: 'class', // Enable dark mode
  // ... rest of config
}
```

2. Create theme toggle component:

```tsx
'use client';
import { useState, useEffect } from 'react';

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [dark]);

  return (
    <button onClick={() => setDark(!dark)}>
      {dark ? '🌞' : '🌙'}
    </button>
  );
}
```

3. Tambah dark variants di classes:

```tsx
<div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
```

## 15. 🚀 Performance Optimization

### Image Optimization

Pakai next/image:

```tsx
import Image from 'next/image';

<Image
  src="/path/to/image.jpg"
  alt="Description"
  width={500}
  height={300}
  loading="lazy" // Lazy loading
  placeholder="blur" // Blur placeholder
/>
```

### Code Splitting

Lazy load components:

```tsx
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
  ssr: false // Disable server-side rendering
});
```

### Caching

Setup cache headers di `next.config.ts`:

```typescript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};
```

## 🎉 Tips Customization

1. **Test di mobile** setelah setiap perubahan
2. **Backup code** sebelum perubahan besar
3. **Commit often** ke Git
4. **Dokumentasi** perubahan Anda
5. **Performance check** dengan Lighthouse

## 🆘 Need Help?

- Tailwind Docs: https://tailwindcss.com/docs
- Next.js Docs: https://nextjs.org/docs
- React Docs: https://react.dev
- CSS Tricks: https://css-tricks.com

---

**Happy Customizing!** 🎨✨
