# 📁 Struktur Project

## Overview

```
meeva-jaya-qurban/
├── app/                      # Next.js App Router
│   ├── admin/               # Halaman Admin
│   │   ├── dashboard/       # Admin Dashboard
│   │   │   └── page.tsx    # Panel kelola domba, testimoni, settings
│   │   └── page.tsx        # Halaman login admin
│   ├── favicon.ico         # Icon website
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout & metadata
│   └── page.tsx            # Halaman utama (Home)
│
├── components/              # React Components
│   ├── Header.tsx          # Navbar dengan navigasi & logo
│   ├── Hero.tsx            # Banner utama dengan CTA
│   ├── ProductSection.tsx  # Section katalog domba dengan filter
│   ├── SheepCard.tsx       # Card produk domba individual
│   ├── AboutSection.tsx    # Section tentang kami & keunggulan
│   ├── TestimonialSection.tsx  # Section testimoni pelanggan
│   ├── FAQSection.tsx      # Section FAQ dengan accordion
│   └── Footer.tsx          # Footer dengan kontak info
│
├── lib/                     # Utilities & Data
│   ├── data.ts             # TypeScript interfaces & default data
│   │                       # - Sheep interface & sheepData
│   │                       # - Testimonial interface & testimonialData
│   │                       # - SiteSettings interface & defaultSiteSettings
│   ├── storage.ts          # LocalStorage helper functions
│   │                       # - getSheep, setSheep
│   │                       # - getTestimonials, setTestimonials
│   │                       # - getSettings, setSettings
│   │                       # - Admin authentication
│   └── utils.ts            # Helper functions
│                           # - formatPrice (format currency)
│                           # - generateWhatsAppLink
│                           # - getStatusColor
│
├── public/                  # Static assets
│   └── .gitkeep            # Placeholder untuk folder images
│
├── node_modules/           # Dependencies (auto-generated)
│
├── .next/                  # Build output (auto-generated)
│
├── package.json            # Dependencies & scripts
├── package-lock.json       # Lock file
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── postcss.config.mjs      # PostCSS configuration
├── next.config.ts          # Next.js configuration
├── vercel.json            # Vercel deployment config
├── .eslintrc.json         # ESLint configuration
├── .gitignore             # Git ignore rules
│
└── Documentation/
    ├── README.md           # Dokumentasi utama (English)
    ├── PANDUAN.md          # Panduan lengkap (Bahasa Indonesia)
    ├── QUICK-START.md      # Quick start guide
    ├── DEPLOYMENT.md       # Panduan deployment ke Vercel
    └── PROJECT-STRUCTURE.md # File ini
```

## 🔍 Detail Per File

### 📂 app/ - Next.js App Router

#### `app/page.tsx`
Halaman utama website (homepage) yang menampilkan:
- Header navigation
- Hero section
- Product catalog dengan filter
- About section
- Testimonials
- FAQ
- Footer

#### `app/layout.tsx`
Root layout yang membungkus semua halaman:
- SEO metadata (title, description, keywords)
- Global styles import
- Font configuration
- HTML lang attribute

#### `app/globals.css`
Global CSS dengan Tailwind directives:
- Base styles
- Component styles
- Utility classes
- Smooth scroll behavior

#### `app/admin/page.tsx`
Halaman login admin:
- Form login dengan password
- Show/hide password toggle
- Authentication check
- Redirect ke dashboard jika sudah login

#### `app/admin/dashboard/page.tsx`
Panel admin lengkap dengan 3 tabs:

**Tab 1 - Produk Domba:**
- List semua domba
- Form tambah/edit domba
- Delete domba
- Real-time update

**Tab 2 - Testimoni:**
- List testimoni
- Form tambah/edit testimoni
- Delete testimoni

**Tab 3 - Pengaturan:**
- Edit site settings (nama, judul, teks)
- Update kontak info (WhatsApp, email, alamat)
- Ganti password admin

### 📂 components/ - React Components

#### `Header.tsx`
Navigation bar dengan:
- Logo dan nama website
- Menu navigasi (desktop & mobile)
- WhatsApp button
- Mobile menu toggle
- Sticky header

#### `Hero.tsx`
Banner utama dengan:
- Judul & subtitle dinamis (dari settings)
- 2 CTA buttons (Lihat Katalog & WhatsApp)
- Scroll indicator
- Gradient background

#### `ProductSection.tsx`
Katalog domba dengan:
- Filter (jenis, status, harga)
- Grid layout responsive
- Render SheepCard components
- Empty state jika tidak ada domba

#### `SheepCard.tsx`
Card produk domba individual:
- Foto domba (placeholder emoji)
- Detail (nama, jenis, bobot, umur, gender)
- Status badge (tersedia/dipesan/terjual)
- Harga formatted
- Tombol WhatsApp dengan pre-filled message

#### `AboutSection.tsx`
Section tentang kami:
- Teks dinamis dari settings
- 4 feature cards (jaminan, garansi, pengiriman, layanan)
- Kontak info (alamat, WhatsApp, email)

#### `TestimonialSection.tsx`
Section testimoni:
- Grid 3 kolom
- Star rating (5 stars)
- Testimonial text
- Customer info (nama, foto, tanggal)

#### `FAQSection.tsx`
FAQ dengan accordion:
- 8 pertanyaan umum
- Expand/collapse functionality
- Icon chevron up/down

#### `Footer.tsx`
Footer dengan:
- About text
- Quick links navigation
- Contact info dengan icons
- Copyright
- Admin login link

### 📂 lib/ - Business Logic

#### `data.ts`
Data models & default data:

**Interfaces:**
```typescript
Sheep {
  id, name, breed, weight, age, 
  gender, price, status, image, description
}

Testimonial {
  id, name, image, text, date
}

SiteSettings {
  siteName, logo, whatsappNumber, address,
  email, heroTitle, heroSubtitle, aboutText
}
```

**Default Data:**
- 6 domba contoh
- 3 testimoni contoh
- Settings default

#### `storage.ts`
LocalStorage management:

**Functions:**
- `getSheep()` - Get domba dari localStorage
- `setSheep(sheep)` - Save domba ke localStorage
- `getTestimonials()` - Get testimoni
- `setTestimonials()` - Save testimoni
- `getSettings()` - Get site settings
- `setSettings()` - Save settings
- `getAdminPassword()` - Get password
- `setAdminPassword()` - Set password
- `checkAdminAuth()` - Check if logged in
- `setAdminAuth()` - Set login status

**Storage Keys:**
- `meeva_sheep_data`
- `meeva_testimonials`
- `meeva_site_settings`
- `meeva_admin_password`
- Session: `meeva_admin_logged_in`

#### `utils.ts`
Helper functions:

**formatPrice(price)**
- Format number ke Rupiah
- Contoh: 4500000 → "Rp 4.500.000"

**generateWhatsAppLink(phone, message)**
- Generate WhatsApp URL dengan pre-filled message
- Encode message untuk URL

**getStatusColor(status)**
- Return Tailwind classes untuk status badge
- Tersedia: green, Dipesan: yellow, Terjual: red

## 🎨 Styling

### Tailwind Configuration
File: `tailwind.config.ts`

**Custom Colors:**
```typescript
primary: {
  DEFAULT: "#FCD34D", // Yellow 300
  dark: "#F59E0B",    // Amber 500
}
```

**Content Paths:**
- `./pages/**/*.{js,ts,jsx,tsx,mdx}`
- `./components/**/*.{js,ts,jsx,tsx,mdx}`
- `./app/**/*.{js,ts,jsx,tsx,mdx}`

## 🔄 Data Flow

### Customer View (Homepage)
```
User Request
    ↓
app/page.tsx (Server Component)
    ↓
Components (Client Components)
    ↓
storage.ts (LocalStorage)
    ↓
Display Data
```

### Admin Panel
```
User Login
    ↓
admin/page.tsx (Auth Check)
    ↓
admin/dashboard/page.tsx
    ↓
Edit Data → storage.ts → LocalStorage
    ↓
Trigger 'storage' event
    ↓
Homepage Auto Update
```

## 🔐 Authentication Flow

```
User Access /admin
    ↓
Check sessionStorage
    ├─ Logged In → Redirect to /admin/dashboard
    └─ Not Logged In → Show Login Form
         ↓
    Enter Password
         ↓
    Verify with localStorage password
         ├─ Correct → Set session → Redirect to dashboard
         └─ Wrong → Show error
```

## 📦 Dependencies

### Core
- `next` - React framework
- `react` - UI library
- `react-dom` - React DOM renderer

### UI
- `tailwindcss` - Utility-first CSS
- `lucide-react` - Icon library

### Dev Tools
- `typescript` - Type safety
- `eslint` - Code linting
- `postcss` - CSS processing

## 🚀 Build Process

```bash
# Development
npm run dev
  ↓
Next.js Dev Server (Hot Reload)
  ↓
localhost:3000

# Production
npm run build
  ↓
TypeScript Compilation
  ↓
Linting & Type Checking
  ↓
Page Generation (Static/Dynamic)
  ↓
Optimization (Minify, Tree-shaking)
  ↓
Output: .next/ folder
  ↓
npm run start (Production Server)
```

## 📱 Responsive Breakpoints

Tailwind default breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

Digunakan di:
- Grid layouts (1 col mobile, 2-3 col desktop)
- Navigation (hamburger mobile, full desktop)
- Typography sizes
- Spacing & padding

## 🔧 Customization Guide

### Ubah Warna Tema
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    DEFAULT: "#YOUR_COLOR",
    dark: "#YOUR_DARK_COLOR",
  },
}
```

### Tambah Data Default
Edit `lib/data.ts`:
```typescript
export const sheepData: Sheep[] = [
  // Tambah domba baru di sini
];
```

### Ubah Font
Edit `app/layout.tsx`:
```typescript
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'] });
```

### Tambah Halaman Baru
1. Buat file di `app/nama-halaman/page.tsx`
2. Export default component
3. Tambahkan ke navigasi di `Header.tsx`

## 💡 Best Practices

### 1. Component Organization
- Satu component per file
- Descriptive naming
- Client components: `'use client'`
- Server components: default

### 2. State Management
- Local state: `useState`
- Persistent: LocalStorage via `storage.ts`
- Future: Consider Context API atau Zustand

### 3. Type Safety
- Semua props dengan TypeScript interfaces
- No `any` types
- Strict mode enabled

### 4. Performance
- Image optimization (next/image)
- Lazy loading components
- Minimize bundle size
- Code splitting automatic

### 5. Accessibility
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Screen reader friendly

## 🔍 Debugging

### Check LocalStorage
```javascript
// Browser Console (F12)
localStorage.getItem('meeva_sheep_data')
localStorage.getItem('meeva_site_settings')
```

### Clear All Data
```javascript
localStorage.clear()
sessionStorage.clear()
```

### View All Storage
```javascript
console.log(localStorage)
console.log(sessionStorage)
```

## 📚 Learn More

- Next.js: https://nextjs.org/docs
- React: https://react.dev
- Tailwind: https://tailwindcss.com/docs
- TypeScript: https://www.typescriptlang.org/docs

---

**Happy Coding!** 🚀
