'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, Scale, Calendar, Info } from 'lucide-react';
import { Sheep } from '@/lib/data';
import { formatPrice, generateWhatsAppLink, getStatusColor } from '@/lib/utils';
import { storage } from '@/lib/storage';
import ImageGallery from './ImageGallery';

interface SheepCardProps {
  sheep: Sheep;
}

export default function SheepCard({ sheep }: SheepCardProps) {
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    const loadSettings = async () => {
      const data = await storage.getSettings();
      setSettings(data);
    };
    loadSettings();
  }, []);

  const handleWhatsAppClick = () => {
    if (!settings) return;
    const message = `Halo, saya tertarik dengan domba berikut:\n\nNama: ${sheep.name}\nJenis: ${sheep.breed}\nBobot: ${sheep.weight} kg\nHarga: ${formatPrice(sheep.price)}\n\nMohon info lebih lanjut.`;
    const link = generateWhatsAppLink(settings.whatsapp_number, message);
    window.open(link, '_blank');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Image Gallery with Status Badge */}
      <div className="relative">
        <ImageGallery images={sheep.images} alt={sheep.name} />
        {/* Status Badge */}
        <div className="absolute top-4 right-4 z-20">
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(sheep.status)}`}>
            {sheep.status}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{sheep.name}</h3>
        
        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <Info size={16} />
            <span>{sheep.breed}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Scale size={16} />
            <span>{sheep.weight} kg</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar size={16} />
            <span>{sheep.age}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <span className="font-semibold">{sheep.gender}</span>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{sheep.description}</p>

        {/* Price */}
        <div className="mb-4">
          <p className="text-2xl font-bold text-primary-dark">{formatPrice(sheep.price)}</p>
        </div>

        {/* Action Button */}
        {sheep.status === 'Tersedia' ? (
          <button
            onClick={handleWhatsAppClick}
            className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition flex items-center justify-center gap-2 font-semibold"
          >
            <MessageCircle size={20} />
            Pesan via WhatsApp
          </button>
        ) : (
          <button
            disabled
            className="w-full bg-gray-300 text-gray-600 py-3 rounded-lg cursor-not-allowed font-semibold"
          >
            {sheep.status}
          </button>
        )}
      </div>
    </div>
  );
}
