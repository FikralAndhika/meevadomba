'use client';

import { useState, useEffect } from 'react';
import { Star, Edit, Plus, Trash2 } from 'lucide-react';
import { storage, type Testimonial } from '@/lib/storage';
import { useAdmin } from '@/lib/admin-context';
import EditModal from './EditModal';

export default function TestimonialSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const { isEditMode } = useAdmin();

  useEffect(() => {
    const loadTestimonials = async () => {
      setLoading(true);
      try {
        const data = await storage.getTestimonials();
        setTestimonials(data);
      } catch (error) {
        console.error('Error loading testimonials:', error);
        setTestimonials([]);
      } finally {
        setLoading(false);
      }
    };
    
    loadTestimonials();
    
    // Auto-update disabled
  }, []);

  const handleAddTestimonial = () => {
    console.log('🆕 Add Testimonial clicked');
    setEditingTestimonial({
      id: '',
      name: '',
      text: '',
      date: new Date().toISOString().split('T')[0],
      image_url: '',
    });
    setShowEditModal(true);
    console.log('✅ Modal should show now');
  };

  const handleEditTestimonial = (testimonial: Testimonial) => {
    console.log('✏️ Edit Testimonial clicked:', testimonial);
    setEditingTestimonial(testimonial);
    setShowEditModal(true);
    console.log('✅ Modal should show now');
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (!confirm('Hapus testimoni ini?')) return;
    await storage.deleteTestimonial(id);
    const data = await storage.getTestimonials();
    setTestimonials(data);
  };

  const saveTestimonial = async (data: any) => {
    try {
      console.log('💾 Saving testimonial:', data);
      
      if (editingTestimonial?.id) {
        // Update existing
        console.log('📝 Updating testimonial ID:', editingTestimonial.id);
        const result = await storage.updateTestimonial(editingTestimonial.id, {
          name: data.name,
          text: data.text,
          date: data.date,
          image_url: data.image_url || '',
          rating: 5, // Always 5 stars
        });
        console.log('✅ Update result:', result);
      } else {
        // Create new
        console.log('➕ Creating new testimonial');
        const result = await storage.createTestimonial({
          name: data.name,
          text: data.text,
          date: data.date,
          image_url: data.image_url || '',
          rating: 5, // Always 5 stars
        });
        console.log('✅ Create result:', result);
      }
      
      const updatedData = await storage.getTestimonials();
      setTestimonials(updatedData);
      console.log('✅ Testimonials reloaded:', updatedData.length);
    } catch (error) {
      console.error('❌ Error saving testimonial:', error);
      alert('Gagal menyimpan testimoni: ' + error);
    }
  };

  return (
    <section id="testimoni" className="py-16 bg-gray-50 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Testimoni Pelanggan
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Kepercayaan dan kepuasan pelanggan adalah prioritas kami
          </p>
        </div>

        {isEditMode && (
          <div className="flex justify-center mb-6">
            <button
              onClick={handleAddTestimonial}
              className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition flex items-center gap-2 shadow-lg"
            >
              <Plus size={20} />
              Tambah Testimoni
            </button>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg p-6">
                <div className="h-20 bg-gray-200 animate-pulse rounded mb-4"></div>
                <div className="h-24 bg-gray-200 animate-pulse rounded mb-4"></div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-200 animate-pulse rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 animate-pulse rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 animate-pulse rounded w-2/3"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : testimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white rounded-xl shadow-lg p-6 relative group">
                {isEditMode && (
                  <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleEditTestimonial(testimonial)}
                      className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition shadow-md"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDeleteTestimonial(testimonial.id)}
                      className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition shadow-md"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                )}

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={20} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 mb-6 italic">&ldquo;{testimonial.text}&rdquo;</p>

                {/* Customer Info */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-2xl overflow-hidden">
                    {testimonial.image_url ? (
                      <img src={testimonial.image_url} alt={testimonial.name} className="w-full h-full object-cover" />
                    ) : (
                      '👤'
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Belum ada testimoni.</p>
          </div>
        )}
      </div>

      {showEditModal && editingTestimonial && (
        <EditModal
          title={editingTestimonial.id ? 'Edit Testimoni' : 'Tambah Testimoni'}
          onClose={() => {
            setShowEditModal(false);
            setEditingTestimonial(null);
          }}
          onSave={saveTestimonial}
          fields={[
            {
              name: 'name',
              label: 'Nama Pelanggan',
              type: 'text',
              placeholder: 'Budi Santoso',
              defaultValue: editingTestimonial.name,
              required: true,
            },
            {
              name: 'text',
              label: 'Testimoni',
              type: 'textarea',
              placeholder: 'Domba sehat, pelayanan ramah...',
              defaultValue: editingTestimonial.text,
              required: true,
            },
            {
              name: 'date',
              label: 'Tanggal',
              type: 'text',
              placeholder: 'Qurban 2026',
              defaultValue: editingTestimonial.date,
              required: true,
            },
            {
              name: 'image_url',
              label: 'URL Foto (opsional)',
              type: 'text',
              placeholder: 'https://example.com/foto.jpg',
              defaultValue: editingTestimonial.image_url,
            },
          ]}
        />
      )}
    </section>
  );
}
