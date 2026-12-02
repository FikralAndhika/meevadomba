import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Debug logging
if (typeof window !== 'undefined') {
  console.log('🔍 Supabase Config Check:');
  console.log('URL:', supabaseUrl ? '✅ Set' : '❌ Missing');
  console.log('Key:', supabaseAnonKey ? `✅ Set (${supabaseAnonKey.length} chars)` : '❌ Missing');
}

if (!supabaseUrl || !supabaseAnonKey) {
  const error = 'Missing Supabase environment variables. Make sure .env.local exists and has NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY';
  console.error('❌', error);
  throw new Error(error);
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types
export interface Sheep {
  id: string;
  name: string;
  breed: string;
  weight: number;
  age: string;
  gender: 'Jantan' | 'Betina';
  price: number;
  cost_price?: number;
  status: 'Tersedia' | 'DP' | 'Lunas' | 'Terjual' | 'Sudah Kirim';
  images: string[];
  video_url?: string;
  description?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  notes?: string;
  total_purchases?: number;
  total_spent?: number;
  tags?: string[];
  created_at?: string;
  updated_at?: string;
}

export interface Transaction {
  id: string;
  sheep_id?: string;
  customer_id?: string;
  customer_name: string;
  customer_phone: string;
  customer_address?: string;
  sheep_name: string;
  sheep_breed?: string;
  selling_price: number;
  cost_price?: number;
  profit?: number;
  payment_status: 'Belum Bayar' | 'DP' | 'Cicilan' | 'Lunas';
  amount_paid?: number;
  amount_remaining?: number;
  delivery_status?: 'Belum Kirim' | 'Dijadwalkan' | 'Dalam Perjalanan' | 'Sudah Kirim';
  delivery_date?: string;
  delivery_address?: string;
  notes?: string;
  transaction_date: string;
  created_at?: string;
  updated_at?: string;
}

export interface Payment {
  id: string;
  transaction_id: string;
  amount: number;
  payment_method: 'Cash' | 'Transfer Bank' | 'E-Wallet' | 'QRIS' | 'Lainnya';
  payment_date: string;
  notes?: string;
  created_at?: string;
}

export interface SiteSettings {
  id: string;
  site_name?: string;
  logo_url?: string;
  whatsapp_number?: string;
  email?: string;
  address?: string;
  hero_title?: string;
  hero_subtitle?: string;
  about_text?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  image_url?: string;
  text: string;
  rating?: number;
  date?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Expense {
  id: string;
  date: string;
  category: string;
  description: string;
  amount: number;
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  display_order: number;
  created_at?: string;
}
