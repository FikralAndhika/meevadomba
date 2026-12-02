'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Edit } from 'lucide-react';
import { storage, type SiteSettings } from '@/lib/storage';
import { useAdmin } from '@/lib/admin-context';
import EditModal from './EditModal';

export default function Footer() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const { isEditMode } = useAdmin();

  useEffect(() => {
    const loadSettings = async () => {
      const data = await storage.getSettings();
      setSettings(data);
      setLoading(false);
    };
    loadSettings();
  }, []);

  const updateSetting = async (data: any) => {
    if (!settings) return;
    const newSettings = {
      ...settings,
      address: data.address,
      whatsapp_number: data.whatsapp_number,
      email: data.email,
    };
    const result = await storage.setSettings(newSettings);
    if (result) {
      setSettings(result);
    } else {
      alert('Gagal menyimpan pengaturan Footer');
    }
  };

  if (loading || !settings) {
    return (
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="animate-pulse space-y-4">
            <div className="h-20 bg-gray-700 rounded"></div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-gray-800 text-white py-12 relative">
      {isEditMode && (
        <button
          onClick={() => setShowEditModal(true)}
          className="absolute top-4 right-4 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition flex items-center gap-2 shadow-lg z-10"
        >
          <Edit size={18} />
          Edit Footer
        </button>
      )}

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">{settings.site_name || 'Meeva Jaya Qurban'}</h3>
            <p className="text-gray-300 text-sm mb-4">
              Penyedia domba qurban terpercaya dengan pengalaman lebih dari 10 tahun. 
              Jaminan 100% sesuai syarat qurban.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Link Cepat</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-primary transition">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="#produk" className="text-gray-300 hover:text-primary transition">
                  Produk
                </Link>
              </li>
              <li>
                <Link href="#tentang" className="text-gray-300 hover:text-primary transition">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="#testimoni" className="text-gray-300 hover:text-primary transition">
                  Testimoni
                </Link>
              </li>
              <li>
                <Link href="#faq" className="text-gray-300 hover:text-primary transition">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4">Hubungi Kami</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="flex-shrink-0 mt-1" />
                <span className="text-gray-300 text-sm">{settings.address || 'Alamat belum diset'}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="flex-shrink-0" />
                <a 
                  href={`https://wa.me/${settings.whatsapp_number || '628123456789'}`}
                  className="text-gray-300 hover:text-primary transition text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +{settings.whatsapp_number || '628123456789'}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="flex-shrink-0" />
                <a 
                  href={`mailto:${settings.email || 'info@example.com'}`}
                  className="text-gray-300 hover:text-primary transition text-sm"
                >
                  {settings.email || 'info@example.com'}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} {settings.site_name}. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            <Link href="/admin" className="hover:text-primary transition">
              Admin Login
            </Link>
          </p>
        </div>
      </div>

      {showEditModal && (
        <EditModal
          title="Edit Footer / Kontak"
          onClose={() => setShowEditModal(false)}
          onSave={updateSetting}
          fields={[
            {
              name: 'address',
              label: 'Alamat',
              type: 'textarea',
              placeholder: 'Jl. Contoh No. 123, Jakarta',
              defaultValue: settings.address,
            },
            {
              name: 'whatsapp_number',
              label: 'Nomor WhatsApp (dengan kode negara)',
              type: 'text',
              placeholder: '628123456789',
              defaultValue: settings.whatsapp_number,
            },
            {
              name: 'email',
              label: 'Email',
              type: 'email',
              placeholder: 'info@meevajayaqurban.com',
              defaultValue: settings.email,
            },
          ]}
        />
      )}
    </footer>
  );
}
