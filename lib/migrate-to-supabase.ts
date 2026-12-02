/**
 * Helper script to migrate data from localStorage to Supabase
 * Run this once from browser console: 
 * import('/lib/migrate-to-supabase.js').then(m => m.migrateToSupabase())
 */

import { supabase } from './supabase';

export async function migrateToSupabase() {
  console.log('🔄 Starting migration from localStorage to Supabase...');

  try {
    // 1. Migrate Sheep Data
    console.log('📦 Migrating sheep data...');
    const sheepData = localStorage.getItem('meeva_sheep_data');
    if (sheepData) {
      const sheep = JSON.parse(sheepData);
      for (const item of sheep) {
        const { id, ...rest } = item; // Remove old ID, let Supabase generate UUID
        const { data, error } = await supabase
          .from('sheep')
          .insert([rest])
          .select()
          .single();
        
        if (error) {
          console.error('Error inserting sheep:', error, item);
        } else {
          console.log('✅ Migrated sheep:', data.name);
        }
      }
    }

    // 2. Migrate Testimonials
    console.log('💬 Migrating testimonials...');
    const testimonialsData = localStorage.getItem('meeva_testimonials');
    if (testimonialsData) {
      const testimonials = JSON.parse(testimonialsData);
      for (const item of testimonials) {
        const { id, image, ...rest } = item;
        const { data, error } = await supabase
          .from('testimonials')
          .insert([{
            ...rest,
            image_url: image, // Map 'image' to 'image_url'
          }])
          .select()
          .single();
        
        if (error) {
          console.error('Error inserting testimonial:', error, item);
        } else {
          console.log('✅ Migrated testimonial:', data.name);
        }
      }
    }

    // 3. Migrate Site Settings
    console.log('⚙️ Migrating site settings...');
    const settingsData = localStorage.getItem('meeva_site_settings');
    if (settingsData) {
      const settings = JSON.parse(settingsData);
      const { data, error } = await supabase
        .from('site_settings')
        .upsert([{
          site_name: settings.siteName,
          logo_url: settings.logo,
          whatsapp_number: settings.whatsappNumber,
          email: settings.email,
          address: settings.address,
          hero_title: settings.heroTitle,
          hero_subtitle: settings.heroSubtitle,
          about_text: settings.aboutText,
        }])
        .select()
        .single();
      
      if (error) {
        console.error('Error upserting settings:', error);
      } else {
        console.log('✅ Migrated settings');
      }
    }

    console.log('✅ Migration completed!');
    console.log('📝 localStorage data has been migrated to Supabase');
    console.log('⚠️ You can now clear localStorage if everything looks good in Supabase');

  } catch (err) {
    console.error('❌ Migration failed:', err);
  }
}

// Auto-run if imported as module
if (typeof window !== 'undefined') {
  (window as any).migrateToSupabase = migrateToSupabase;
  console.log('Migration function loaded. Run: migrateToSupabase()');
}
