'use client';

import { useState, useEffect } from 'react';
import { ChevronDown, Edit } from 'lucide-react';
import { storage, type SiteSettings } from '@/lib/storage';
import { useAdmin } from '@/lib/admin-context';
import EditModal from './EditModal';

export default function Hero() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const { isEditMode } = useAdmin();

  useEffect(() => {
    const loadSettings = async () => {
      setLoading(true);
      const data = await storage.getSettings();
      setSettings(data);
      setLoading(false);
    };
    
    loadSettings();
    
    // Polling disabled - hanya load sekali
    // Kalau mau auto-update, uncomment baris di bawah:
    // const interval = setInterval(loadSettings, 30000); // 30 detik
    // return () => clearInterval(interval);
  }, []);

  const updateSetting = async (data: any) => {
    if (!settings) return;
    
    const newSettings = {
      ...settings,
      hero_title: data.hero_title,
      hero_subtitle: data.hero_subtitle,
    };
    
    const result = await storage.setSettings(newSettings);
    if (result) {
      setSettings(result);
    } else {
      alert('Gagal menyimpan pengaturan Hero');
    }
  };

  if (loading || !settings) {
    // Show default content instead of loading forever
    if (!loading && !settings) {
      return (
        <section className="bg-gradient-to-br from-primary via-yellow-200 to-primary-dark py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Domba Qurban Berkualitas, Terpercaya & Amanah
              </h2>
              <p className="text-lg md:text-xl text-gray-700 mb-8">
                Pilih domba qurban terbaik untuk ibadah Anda. Dijamin sehat, sudah poel, dan sesuai syariat.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#produk" className="bg-gray-800 text-white px-8 py-4 rounded-full hover:bg-gray-900 transition text-lg font-semibold">
                  Lihat Katalog Domba
                </a>
                <a href="https://wa.me/628123456789" target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white px-8 py-4 rounded-full hover:bg-green-600 transition text-lg font-semibold">
                  Konsultasi via WhatsApp
                </a>
              </div>
              <div className="mt-16 animate-bounce">
                <ChevronDown size={32} className="mx-auto text-gray-700" />
              </div>
            </div>
          </div>
        </section>
      );
    }
    
    // Loading skeleton
    return (
      <section className="bg-gradient-to-br from-primary via-yellow-200 to-primary-dark py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="h-12 bg-gray-800 bg-opacity-20 animate-pulse rounded mb-6"></div>
            <div className="h-6 bg-gray-800 bg-opacity-20 animate-pulse rounded mb-8 max-w-2xl mx-auto"></div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="h-14 w-56 bg-gray-800 bg-opacity-30 animate-pulse rounded-full"></div>
              <div className="h-14 w-56 bg-gray-800 bg-opacity-30 animate-pulse rounded-full"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gradient-to-br from-primary via-yellow-200 to-primary-dark py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            {settings.hero_title || 'Domba Qurban Berkualitas, Terpercaya & Amanah'}
          </h2>
          <p className="text-lg md:text-xl text-gray-700 mb-8">
            {settings.hero_subtitle || 'Pilih domba qurban terbaik untuk ibadah Anda'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#produk"
              className="bg-gray-800 text-white px-8 py-4 rounded-full hover:bg-gray-900 transition text-lg font-semibold"
            >
              Lihat Katalog Domba
            </a>
            <a
              href={`https://wa.me/${settings.whatsapp_number || '628123456789'}?text=Halo,%20saya%20ingin%20bertanya%20tentang%20domba%20qurban`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-8 py-4 rounded-full hover:bg-green-600 transition text-lg font-semibold"
            >
              Konsultasi via WhatsApp
            </a>
          </div>
          
          {/* Scroll indicator */}
          <div className="mt-16 animate-bounce">
            <ChevronDown size={32} className="mx-auto text-gray-700" />
          </div>
        </div>
      </div>

      {/* Edit Button (only in edit mode) */}
      {isEditMode && (
        <button
          onClick={() => setShowEditModal(true)}
          className="absolute top-4 right-4 flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-lg"
        >
          <Edit size={18} />
          Edit Hero
        </button>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <EditModal
          title="Edit Hero Section"
          onClose={() => setShowEditModal(false)}
          onSave={updateSetting}
          fields={[
            {
              name: 'hero_title',
              label: 'Judul Utama',
              type: 'text',
              defaultValue: settings?.hero_title || '',
              placeholder: 'Domba Qurban Berkualitas...'
            },
            {
              name: 'hero_subtitle',
              label: 'Subtitle',
              type: 'textarea',
              defaultValue: settings?.hero_subtitle || '',
              placeholder: 'Pilih domba qurban terbaik...',
              rows: 2
          }
        ]}
        />
      )}
    </section>
  );
}
