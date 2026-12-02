'use client';

import { useState, useEffect } from 'react';
import { Filter, Edit, ExternalLink } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Sheep } from '@/lib/data';
import { storage } from '@/lib/storage';
import { useAdmin } from '@/lib/admin-context';
import SheepCard from './SheepCard';

export default function ProductSection() {
  const [sheep, setSheep] = useState<Sheep[]>([]);
  const [filteredSheep, setFilteredSheep] = useState<Sheep[]>([]);
  const [breedFilter, setBreedFilter] = useState<string>('Semua');
  const [statusFilter, setStatusFilter] = useState<string>('Semua');
  const [priceFilter, setPriceFilter] = useState<string>('Semua');
  const { isEditMode } = useAdmin();
  const router = useRouter();

  useEffect(() => {
    const loadSheep = async () => {
      const data = await storage.getSheep();
      setSheep(data);
      setFilteredSheep(data);
    };
    
    loadSheep();
    
    // Auto-update disabled - hanya load sekali
  }, []);

  useEffect(() => {
    let filtered = [...sheep];

    // Filter by breed
    if (breedFilter !== 'Semua') {
      filtered = filtered.filter(s => s.breed === breedFilter);
    }

    // Filter by status
    if (statusFilter !== 'Semua') {
      filtered = filtered.filter(s => s.status === statusFilter);
    }

    // Filter by price
    if (priceFilter !== 'Semua') {
      if (priceFilter === 'Di bawah 4.5 jt') {
        filtered = filtered.filter(s => s.price < 4500000);
      } else if (priceFilter === '4.5 - 5.5 jt') {
        filtered = filtered.filter(s => s.price >= 4500000 && s.price <= 5500000);
      } else if (priceFilter === 'Di atas 5.5 jt') {
        filtered = filtered.filter(s => s.price > 5500000);
      }
    }

    setFilteredSheep(filtered);
  }, [breedFilter, statusFilter, priceFilter, sheep]);

  const breeds = ['Semua', ...Array.from(new Set(sheep.map(s => s.breed)))];
  const statuses = ['Semua', 'Tersedia', 'Dipesan', 'Terjual'];
  const prices = ['Semua', 'Di bawah 4.5 jt', '4.5 - 5.5 jt', 'Di atas 5.5 jt'];

  return (
    <section id="produk" className="py-16 bg-gray-50 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Katalog Domba Qurban
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Pilih domba qurban terbaik untuk ibadah Anda. Semua domba sudah memenuhi syarat qurban.
          </p>
        </div>

        {isEditMode && (
          <div className="flex justify-center mb-6">
            <button
              onClick={() => router.push('/produk')}
              className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition flex items-center gap-2 shadow-lg"
            >
              <Edit size={20} />
              Kelola Produk
            </button>
          </div>
        )}

        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter size={20} className="text-gray-600" />
            <h3 className="font-semibold text-gray-800">Filter Domba</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Breed Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Jenis/Ras
              </label>
              <select
                value={breedFilter}
                onChange={(e) => setBreedFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {breeds.map(breed => (
                  <option key={breed} value={breed}>{breed}</option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rentang Harga
              </label>
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {prices.map(price => (
                  <option key={price} value={price}>{price}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid - Show only 6 on homepage */}
        {filteredSheep.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {filteredSheep.slice(0, 6).map(sheepItem => (
                <SheepCard key={sheepItem.id} sheep={sheepItem} />
              ))}
            </div>
            
            {/* View All Button */}
            <div className="text-center">
              <button
                onClick={() => router.push('/produk')}
                className="bg-primary text-white px-8 py-4 rounded-lg hover:bg-primary-dark transition text-lg font-semibold shadow-lg"
              >
                Lihat Semua Produk ({sheep.length} Domba)
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">Tidak ada domba yang sesuai dengan filter.</p>
          </div>
        )}
      </div>
    </section>
  );
}
