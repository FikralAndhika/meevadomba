// Re-export types from supabase.ts for backward compatibility
export type { Sheep, Testimonial, SiteSettings, Expense } from './supabase';

// Legacy interfaces for reference (now using Supabase types)
// export interface Sheep { ... }
// export interface Testimonial { ... }
// export interface SiteSettings { ... }

// Legacy dummy data (not used anymore - data now comes from Supabase)
// Kept here for reference only

// Data domba default (DEPRECATED - use Supabase)
export const sheepData: any[] = [];

// Data testimonial default (DEPRECATED - use Supabase)
export const testimonialData: any[] = [];

// Site settings default (DEPRECATED - use Supabase)
export const defaultSiteSettings: any = {
  site_name: 'Meeva Jaya Qurban',
  logo_url: '/logo.png',
  whatsapp_number: '628123456789',
  address: 'Jl. Peternakan No. 123, Bogor, Jawa Barat',
  email: 'info@meevajayaqurban.com',
  hero_title: 'Domba Qurban Berkualitas, Terpercaya & Amanah',
  hero_subtitle: 'Pilih domba qurban terbaik untuk ibadah Anda. Dijamin sehat, sudah poel, dan sesuai syariat.',
  about_text: 'Meeva Jaya Qurban adalah penyedia domba qurban terpercaya dengan pengalaman lebih dari 10 tahun. Kami menjamin setiap domba yang kami jual memenuhi syarat qurban: sehat, cukup umur, dan tidak cacat. Peternakan kami berlokasi di Bogor dengan fasilitas modern dan pemeliharaan yang baik.'
};
