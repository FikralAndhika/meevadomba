'use client';

import { useState, useEffect } from 'react';
import { Filter, ArrowLeft, Plus, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sheep } from '@/lib/data';
import { storage } from '@/lib/storage';
import { useAdmin } from '@/lib/admin-context';
import SheepCard from '@/components/SheepCard';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AdminToolbar from '@/components/AdminToolbar';
import SheepEditModal from '@/components/SheepEditModal';

export default function ProdukPage() {
  const [sheep, setSheep] = useState<Sheep[]>([]);
  const [filteredSheep, setFilteredSheep] = useState<Sheep[]>([]);
  const [breedFilter, setBreedFilter] = useState<string>('Semua');
  const [statusFilter, setStatusFilter] = useState<string>('Semua');
  const [priceFilter, setPriceFilter] = useState<string>('Semua');
  const [loading, setLoading] = useState(true);
  const { isEditMode } = useAdmin();
  const router = useRouter();
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingSheep, setEditingSheep] = useState<Sheep | null>(null);

  useEffect(() => {
    loadSheep();
  }, []);

  const loadSheep = async () => {
    setLoading(true);
    const data = await storage.getSheep();
    setSheep(data);
    setFilteredSheep(data);
    setLoading(false);
  };

  const handleAddSheep = () => {
    setEditingSheep({
      id: '',
      name: '',
      breed: '',
      weight: 0,
      age: '',
      gender: 'Jantan',
      price: 0,
      cost_price: 0,
      status: 'Tersedia',
      images: [],
      description: '',
    } as Sheep);
    setShowEditModal(true);
  };

  const handleEditSheep = (sheep: Sheep) => {
    setEditingSheep(sheep);
    setShowEditModal(true);
  };

  const handleDeleteSheep = async (sheepId: string, sheepName: string) => {
    if (!confirm(`Hapus domba "${sheepName}"?`)) return;
    
    const success = await storage.deleteSheep(sheepId);
    if (success) {
      await loadSheep();
    } else {
      alert('Gagal menghapus domba');
    }
  };

  const handleSaveSheep = async (data: any) => {
    // Save current scroll position
    const scrollPosition = window.scrollY;
    
    if (editingSheep?.id) {
      // Update existing
      await storage.updateSheep(editingSheep.id, data);
    } else {
      // Add new
      await storage.addSheep(data);
    }
    await loadSheep();
    
    // Restore scroll position after a short delay (to let DOM update)
    setTimeout(() => {
      window.scrollTo({ top: scrollPosition, behavior: 'instant' });
    }, 100);
  };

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
  const statuses = ['Semua', 'Tersedia', 'DP', 'Lunas', 'Terjual'];
  const prices = ['Semua', 'Di bawah 4.5 jt', '4.5 - 5.5 jt', 'Di atas 5.5 jt'];

  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-gray-50 pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Link 
            href="/#produk"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark mb-8 transition"
          >
            <ArrowLeft size={20} />
            Kembali ke Beranda
          </Link>

          {/* Page Title */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Katalog Domba Qurban
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Pilih domba qurban terbaik untuk ibadah Anda. Semua domba sudah memenuhi syarat qurban.
            </p>
          </div>

          {/* Add Sheep Button (Edit Mode Only) */}
          {isEditMode && (
            <div className="flex justify-center mb-8">
              <button
                onClick={handleAddSheep}
                className="bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition flex items-center gap-2 shadow-lg text-lg font-semibold"
              >
                <Plus size={24} />
                Tambah Domba Baru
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
                  Jenis Domba
                </label>
                <select
                  value={breedFilter}
                  onChange={(e) => setBreedFilter(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {breeds.map((breed) => (
                    <option key={breed} value={breed}>
                      {breed}
                    </option>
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
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Harga
                </label>
                <select
                  value={priceFilter}
                  onChange={(e) => setPriceFilter(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {prices.map((price) => (
                    <option key={price} value={price}>
                      {price}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results Info */}
          <div className="mb-6">
            <p className="text-gray-600">
              Menampilkan <span className="font-semibold text-gray-800">{filteredSheep.length}</span> domba
              {breedFilter !== 'Semua' || statusFilter !== 'Semua' || priceFilter !== 'Semua' ? (
                <span> dari <span className="font-semibold">{sheep.length}</span> total domba</span>
              ) : null}
            </p>
          </div>

          {/* Sheep Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <div className="h-64 bg-gray-200 animate-pulse"></div>
                  <div className="p-6 space-y-3">
                    <div className="h-6 bg-gray-200 animate-pulse rounded"></div>
                    <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 animate-pulse rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredSheep.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSheep.map((item) => (
                <div key={item.id} className="relative group">
                  {isEditMode && (
                    <div className="absolute top-2 right-2 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEditSheep(item)}
                        className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition shadow-lg"
                        title="Edit Domba"
                      >
                        <Edit size={20} />
                      </button>
                      <button
                        onClick={() => handleDeleteSheep(item.id, item.name)}
                        className="bg-red-500 text-white p-3 rounded-lg hover:bg-red-600 transition shadow-lg"
                        title="Hapus Domba"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  )}
                  <SheepCard sheep={item} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg">
                Tidak ada domba yang sesuai dengan filter.
              </p>
              <button
                onClick={() => {
                  setBreedFilter('Semua');
                  setStatusFilter('Semua');
                  setPriceFilter('Semua');
                }}
                className="mt-4 text-primary hover:text-primary-dark font-semibold"
              >
                Reset Filter
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
      <AdminToolbar />
      
      {/* Sheep Edit Modal */}
      {showEditModal && editingSheep && (
        <SheepEditModal
          sheep={editingSheep}
          onClose={() => {
            setShowEditModal(false);
            setEditingSheep(null);
          }}
          onSave={handleSaveSheep}
        />
      )}
    </>
  );
}
