'use client';

import { useState, useEffect } from 'react';
import { CheckCircle, Shield, Truck, HeartHandshake, Edit } from 'lucide-react';
import { storage, type SiteSettings } from '@/lib/storage';
import { useAdmin } from '@/lib/admin-context';
import EditModal from './EditModal';

export default function AboutSection() {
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
    
    // Polling disabled
    // const interval = setInterval(loadSettings, 30000);
    // return () => clearInterval(interval);
  }, []);

  const updateSetting = async (data: any) => {
    if (!settings) return;
    const newSettings = {
      ...settings,
      about_text: data.about_text,
      address: data.address,
      whatsapp_number: data.whatsapp_number,
      email: data.email,
    };
    const result = await storage.setSettings(newSettings);
    if (result) {
      setSettings(result);
    } else {
      alert('Gagal menyimpan pengaturan About');
    }
  };

  const features = [
    {
      icon: <Shield size={40} />,
      title: 'Jaminan Syarat Sah Qurban',
      description: 'Domba sehat, sudah poel (cukup umur), tidak cacat, dan sesuai syariat Islam.'
    },
    {
      icon: <CheckCircle size={40} />,
      title: 'Garansi Kesehatan',
      description: 'Jika domba sakit atau mati sebelum hari H, kami ganti atau refund 100%.'
    },
    {
      icon: <Truck size={40} />,
      title: 'Pengiriman Aman',
      description: 'Pengiriman ke seluruh Jabodetabek dengan armada khusus ternak.'
    },
    {
      icon: <HeartHandshake size={40} />,
      title: 'Layanan Penyembelihan',
      description: 'Tersedia jasa penyembelihan dan pembagian daging sesuai permintaan.'
    }
  ];

  if (loading || !settings) {
    return (
      <section id="tentang" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="h-10 bg-gray-200 animate-pulse rounded w-96 mx-auto mb-4"></div>
            <div className="h-20 bg-gray-200 animate-pulse rounded max-w-3xl mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="tentang" className="py-16 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Mengapa Memilih {settings.site_name || 'Meeva Jaya Qurban'}?
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            {settings.about_text || 'Kami adalah penyedia domba qurban terpercaya'}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-full text-gray-800 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="bg-gray-50 rounded-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Alamat</h4>
              <p className="text-gray-600 text-sm">{settings.address || 'Alamat belum diset'}</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">WhatsApp</h4>
              <a 
                href={`https://wa.me/${settings.whatsapp_number || '628123456789'}`}
                className="text-green-600 hover:text-green-700 text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                +{settings.whatsapp_number || '628123456789'}
              </a>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Email</h4>
              <a 
                href={`mailto:${settings.email || 'info@meevajayaqurban.com'}`}
                className="text-blue-600 hover:text-blue-700 text-sm"
              >
                {settings.email || 'info@meevajayaqurban.com'}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Button (only in edit mode) */}
      {isEditMode && (
        <button
          onClick={() => setShowEditModal(true)}
          className="absolute top-4 right-4 flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-lg z-10"
        >
          <Edit size={18} />
          Edit About & Contact
        </button>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <EditModal
          title="Edit About & Contact"
          onClose={() => setShowEditModal(false)}
          onSave={updateSetting}
          fields={[
            {
              name: 'about_text',
              label: 'Teks Tentang Kami',
              type: 'textarea',
              defaultValue: settings?.about_text || '',
              placeholder: 'Ceritakan tentang perusahaan Anda...',
              rows: 4
            },
            {
              name: 'address',
              label: 'Alamat',
              type: 'textarea',
              defaultValue: settings?.address || '',
              placeholder: 'Jl. Contoh No. 123...',
              rows: 2
            },
            {
              name: 'whatsapp_number',
              label: 'Nomor WhatsApp',
              type: 'tel',
              defaultValue: settings?.whatsapp_number || '',
              placeholder: '628123456789'
            },
            {
              name: 'email',
              label: 'Email',
              type: 'email',
              defaultValue: settings?.email || '',
              placeholder: 'info@example.com'
            }
          ]}
        />
      )}
    </section>
  );
}
