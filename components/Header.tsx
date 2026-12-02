'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone } from 'lucide-react';
import { storage, type SiteSettings } from '@/lib/storage';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSettings = async () => {
      setLoading(true);
      const data = await storage.getSettings();
      setSettings(data);
      setLoading(false);
    };
    
    loadSettings();
    
    // Polling disabled
  }, []);

  if (loading || !settings) {
    return (
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="h-14 w-48 bg-gray-200 animate-pulse rounded"></div>
            <div className="hidden md:flex gap-4">
              <div className="h-10 w-20 bg-gray-200 animate-pulse rounded"></div>
              <div className="h-10 w-20 bg-gray-200 animate-pulse rounded"></div>
              <div className="h-10 w-20 bg-gray-200 animate-pulse rounded"></div>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            {settings.logo_url && settings.logo_url !== '/logo.png' ? (
              <Image
                src={settings.logo_url}
                alt={settings.site_name || 'Logo'}
                width={180}
                height={60}
                className="h-14 w-auto"
                priority
              />
            ) : (
              <>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🐐</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-800">{settings.site_name || 'Meeva Jaya Qurban'}</h1>
                  <p className="text-xs text-gray-600">Domba Qurban Terpercaya</p>
                </div>
              </>
            )}
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-gray-700 hover:text-primary-dark transition">
              Beranda
            </Link>
            <Link href="#produk" className="text-gray-700 hover:text-primary-dark transition">
              Produk
            </Link>
            <Link href="#tentang" className="text-gray-700 hover:text-primary-dark transition">
              Tentang
            </Link>
            <Link href="#testimoni" className="text-gray-700 hover:text-primary-dark transition">
              Testimoni
            </Link>
            <Link href="#faq" className="text-gray-700 hover:text-primary-dark transition">
              FAQ
            </Link>
            <a
              href={`https://wa.me/${settings.whatsapp_number || '628123456789'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-6 py-2 rounded-full hover:bg-green-600 transition flex items-center gap-2"
            >
              <Phone size={18} />
              Hubungi Kami
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3">
            <Link href="/" className="text-gray-700 hover:text-primary-dark transition py-2">
              Beranda
            </Link>
            <Link href="#produk" className="text-gray-700 hover:text-primary-dark transition py-2">
              Produk
            </Link>
            <Link href="#tentang" className="text-gray-700 hover:text-primary-dark transition py-2">
              Tentang
            </Link>
            <Link href="#testimoni" className="text-gray-700 hover:text-primary-dark transition py-2">
              Testimoni
            </Link>
            <Link href="#faq" className="text-gray-700 hover:text-primary-dark transition py-2">
              FAQ
            </Link>
            <a
              href={`https://wa.me/${settings.whatsapp_number || '628123456789'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-6 py-2 rounded-full hover:bg-green-600 transition flex items-center gap-2 justify-center"
            >
              <Phone size={18} />
              Hubungi Kami
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
