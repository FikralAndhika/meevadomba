import { supabase, type Sheep as SupabaseSheep, type Testimonial as SupabaseTestimonial, type SiteSettings as SupabaseSiteSettings, type Expense as SupabaseExpense, type FAQ as SupabaseFAQ, type Transaction as SupabaseTransaction } from './supabase';
import { sheepData, testimonialData, defaultSiteSettings } from './data';

// Re-export types from supabase
export type Sheep = SupabaseSheep;
export type Testimonial = SupabaseTestimonial;
export type SiteSettings = SupabaseSiteSettings;
export type Expense = SupabaseExpense;
export type FAQ = SupabaseFAQ;
export type Transaction = SupabaseTransaction;

// Default admin password
const DEFAULT_ADMIN_PASSWORD = 'admin123';

// Storage helpers - now using Supabase
export const storage = {
  // Sheep
  getSheep: async (): Promise<Sheep[]> => {
    try {
      const { data, error } = await supabase
        .from('sheep')
        .select('*')
        .order('id', { ascending: true }); // Sort by ID (urutan tetap tidak berubah)
      
      if (error) {
        console.error('Error fetching sheep:', error);
        return [];
      }
      
      return data || [];
    } catch (err) {
      console.error('Error in getSheep:', err);
      return [];
    }
  },
  
  setSheep: async (sheep: Sheep[]) => {
    // Not used - we'll use individual add/update/delete methods
    console.warn('setSheep is deprecated, use addSheep/updateSheep/deleteSheep instead');
  },

  addSheep: async (sheep: Omit<Sheep, 'id' | 'created_at' | 'updated_at'>): Promise<Sheep | null> => {
    try {
      console.log('🐑 Adding sheep to Supabase:', sheep);
      
      const { data, error } = await supabase
        .from('sheep')
        .insert([sheep])
        .select()
        .single();
      
      if (error) {
        console.error('❌ Error adding sheep:', error);
        console.error('Error details:', JSON.stringify(error, null, 2));
        return null;
      }
      
      console.log('✅ Sheep added successfully:', data);
      return data;
    } catch (err) {
      console.error('❌ Exception in addSheep:', err);
      return null;
    }
  },

  updateSheep: async (id: string, updates: Partial<Sheep>): Promise<Sheep | null> => {
    try {
      const { data, error } = await supabase
        .from('sheep')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      if (error) {
        console.error('Error updating sheep:', error);
        return null;
      }
      
      return data;
    } catch (err) {
      console.error('Error in updateSheep:', err);
      return null;
    }
  },

  deleteSheep: async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('sheep')
        .delete()
        .eq('id', id);
      
      if (error) {
        console.error('Error deleting sheep:', error);
        return false;
      }
      
      return true;
    } catch (err) {
      console.error('Error in deleteSheep:', err);
      return false;
    }
  },
  
  // Testimonials
  getTestimonials: async (): Promise<Testimonial[]> => {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error('Error fetching testimonials:', error);
        return [];
      }
      
      return data || [];
    } catch (err) {
      console.error('Error in getTestimonials:', err);
      return [];
    }
  },
  
  setTestimonials: async (testimonials: Testimonial[]) => {
    console.warn('setTestimonials is deprecated');
  },

  addTestimonial: async (testimonial: Omit<Testimonial, 'id' | 'created_at' | 'updated_at'>): Promise<Testimonial | null> => {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .insert([testimonial])
        .select()
        .single();
      
      if (error) {
        console.error('Error adding testimonial:', error);
        return null;
      }
      
      return data;
    } catch (err) {
      console.error('Error in addTestimonial:', err);
      return null;
    }
  },

  updateTestimonial: async (id: string, updates: Partial<Testimonial>): Promise<Testimonial | null> => {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      if (error) {
        console.error('Error updating testimonial:', error);
        return null;
      }
      
      return data;
    } catch (err) {
      console.error('Error in updateTestimonial:', err);
      return null;
    }
  },

  // Alias for addTestimonial (for consistency)
  createTestimonial: async (testimonial: Omit<Testimonial, 'id' | 'created_at'>): Promise<Testimonial | null> => {
    return storage.addTestimonial(testimonial);
  },

  deleteTestimonial: async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('testimonials')
        .delete()
        .eq('id', id);
      
      if (error) {
        console.error('Error deleting testimonial:', error);
        return false;
      }
      
      return true;
    } catch (err) {
      console.error('Error in deleteTestimonial:', err);
      return false;
    }
  },
  
  // Settings
  getSettings: async (): Promise<SiteSettings | null> => {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .limit(1)
        .single();
      
      if (error) {
        console.error('Error fetching settings:', error);
        return null;
      }
      
      return data;
    } catch (err) {
      console.error('Error in getSettings:', err);
      return null;
    }
  },
  
  setSettings: async (settings: Partial<SiteSettings>): Promise<SiteSettings | null> => {
    try {
      // Get existing settings first
      const { data: existing } = await supabase
        .from('site_settings')
        .select('id')
        .limit(1)
        .single();

      if (existing) {
        // Update existing
        const { data, error } = await supabase
          .from('site_settings')
          .update(settings)
          .eq('id', existing.id)
          .select()
          .single();
        
        if (error) {
          console.error('Error updating settings:', error);
          return null;
        }
        
        return data;
      } else {
        // Insert new
        const { data, error } = await supabase
          .from('site_settings')
          .insert([settings])
          .select()
          .single();
        
        if (error) {
          console.error('Error inserting settings:', error);
          return null;
        }
        
        return data;
      }
    } catch (err) {
      console.error('Error in setSettings:', err);
      return null;
    }
  },
  
  // Admin - still using localStorage for now (simple auth)
  getAdminPassword: (): string => {
    if (typeof window === 'undefined') return DEFAULT_ADMIN_PASSWORD;
    return localStorage.getItem('meeva_admin_password') || DEFAULT_ADMIN_PASSWORD;
  },
  
  setAdminPassword: (password: string) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('meeva_admin_password', password);
  },
  
  checkAdminAuth: (): boolean => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem('meeva_admin_logged_in') === 'true';
  },
  
  setAdminAuth: (isLoggedIn: boolean) => {
    if (typeof window === 'undefined') return;
    if (isLoggedIn) {
      sessionStorage.setItem('meeva_admin_logged_in', 'true');
    } else {
      sessionStorage.removeItem('meeva_admin_logged_in');
    }
  },

  // Expenses CRUD
  getExpenses: async (startDate?: string, endDate?: string): Promise<Expense[]> => {
    try {
      let query = supabase
        .from('expenses')
        .select('*')
        .order('date', { ascending: false });
      
      if (startDate) {
        query = query.gte('date', startDate);
      }
      if (endDate) {
        query = query.lte('date', endDate);
      }
      
      const { data, error } = await query;
      
      if (error) {
        console.error('Error fetching expenses:', error);
        return [];
      }
      
      return data || [];
    } catch (err) {
      console.error('Error in getExpenses:', err);
      return [];
    }
  },

  addExpense: async (expense: Omit<Expense, 'id' | 'created_at' | 'updated_at'>): Promise<Expense | null> => {
    try {
      const { data, error } = await supabase
        .from('expenses')
        .insert([expense])
        .select()
        .single();
      
      if (error) {
        console.error('Error adding expense:', error);
        return null;
      }
      
      return data;
    } catch (err) {
      console.error('Error in addExpense:', err);
      return null;
    }
  },

  updateExpense: async (id: string, updates: Partial<Expense>): Promise<Expense | null> => {
    try {
      const { data, error } = await supabase
        .from('expenses')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      if (error) {
        console.error('Error updating expense:', error);
        return null;
      }
      
      return data;
    } catch (err) {
      console.error('Error in updateExpense:', err);
      return null;
    }
  },

  deleteExpense: async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('expenses')
        .delete()
        .eq('id', id);
      
      if (error) {
        console.error('Error deleting expense:', error);
        return false;
      }
      
      return true;
    } catch (err) {
      console.error('Error in deleteExpense:', err);
      return false;
    }
  },

  // FAQ
  getFAQs: async (): Promise<FAQ[]> => {
    try {
      const { data, error } = await supabase
        .from('faq')
        .select('*')
        .order('display_order', { ascending: true });
      
      if (error) {
        console.error('Error fetching FAQs:', error);
        return [];
      }
      
      return data || [];
    } catch (err) {
      console.error('Error in getFAQs:', err);
      return [];
    }
  },

  createFAQ: async (faq: Omit<FAQ, 'id' | 'created_at'>): Promise<FAQ | null> => {
    try {
      const { data, error } = await supabase
        .from('faq')
        .insert([faq])
        .select()
        .single();
      
      if (error) {
        console.error('Error creating FAQ:', error);
        return null;
      }
      
      return data;
    } catch (err) {
      console.error('Error in createFAQ:', err);
      return null;
    }
  },

  updateFAQ: async (id: string, faq: Partial<FAQ>): Promise<FAQ | null> => {
    try {
      const { data, error } = await supabase
        .from('faq')
        .update(faq)
        .eq('id', id)
        .select()
        .single();
      
      if (error) {
        console.error('Error updating FAQ:', error);
        return null;
      }
      
      return data;
    } catch (err) {
      console.error('Error in updateFAQ:', err);
      return null;
    }
  },

  deleteFAQ: async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('faq')
        .delete()
        .eq('id', id);
      
      if (error) {
        console.error('Error deleting FAQ:', error);
        return false;
      }
      
      return true;
    } catch (err) {
      console.error('Error in deleteFAQ:', err);
      return false;
    }
  },
};
