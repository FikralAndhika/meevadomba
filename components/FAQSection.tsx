'use client';

import { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Edit, Plus, Trash2 } from 'lucide-react';
import { storage, type FAQ } from '@/lib/storage';
import { useAdmin } from '@/lib/admin-context';
import EditModal from './EditModal';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingFAQ, setEditingFAQ] = useState<FAQ | null>(null);
  const { isEditMode } = useAdmin();

  useEffect(() => {
    loadFAQs();
  }, []);

  const loadFAQs = async () => {
    setLoading(true);
    try {
      const data = await storage.getFAQs();
      setFaqs(data);
    } catch (error) {
      console.error('Error loading FAQs:', error);
      setFaqs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddFAQ = () => {
    const nextOrder = faqs.length > 0 ? Math.max(...faqs.map(f => f.display_order)) + 1 : 1;
    setEditingFAQ({
      id: '',
      question: '',
      answer: '',
      display_order: nextOrder,
    });
    setShowEditModal(true);
  };

  const handleEditFAQ = (faq: FAQ) => {
    setEditingFAQ(faq);
    setShowEditModal(true);
  };

  const handleDeleteFAQ = async (id: string) => {
    if (!confirm('Hapus FAQ ini?')) return;
    await storage.deleteFAQ(id);
    await loadFAQs();
  };

  const saveFAQ = async (data: any) => {
    if (editingFAQ?.id) {
      // Update existing
      await storage.updateFAQ(editingFAQ.id, {
        question: data.question,
        answer: data.answer,
        display_order: parseInt(data.display_order),
      });
    } else {
      // Create new
      await storage.createFAQ({
        question: data.question,
        answer: data.answer,
        display_order: parseInt(data.display_order),
      });
    }
    await loadFAQs();
  };

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Pertanyaan Yang Sering Diajukan
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Temukan jawaban atas pertanyaan umum seputar domba qurban
          </p>
        </div>

        {isEditMode && (
          <div className="flex justify-center mb-6">
            <button
              onClick={handleAddFAQ}
              className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition flex items-center gap-2 shadow-lg"
            >
              <Plus size={20} />
              Tambah FAQ
            </button>
          </div>
        )}

        {loading ? (
          <div className="max-w-3xl mx-auto space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-200 animate-pulse h-16 rounded-xl"></div>
            ))}
          </div>
        ) : faqs.length > 0 ? (
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <div key={faq.id} className="mb-4 relative group">
                {isEditMode && (
                  <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <button
                      onClick={() => handleEditFAQ(faq)}
                      className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition shadow-md"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDeleteFAQ(faq.id)}
                      className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition shadow-md"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                )}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full bg-gray-50 hover:bg-gray-100 p-6 rounded-xl flex justify-between items-center transition text-left"
                >
                  <span className="font-semibold text-gray-800 pr-4">{faq.question}</span>
                  {openIndex === index ? (
                    <ChevronUp size={24} className="text-primary-dark flex-shrink-0" />
                  ) : (
                    <ChevronDown size={24} className="text-gray-600 flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="bg-white border border-gray-200 rounded-xl p-6 mt-2">
                    <p className="text-gray-700">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Belum ada FAQ.</p>
          </div>
        )}
      </div>

      {showEditModal && editingFAQ && (
        <EditModal
          title={editingFAQ.id ? 'Edit FAQ' : 'Tambah FAQ'}
          onClose={() => {
            setShowEditModal(false);
            setEditingFAQ(null);
          }}
          onSave={saveFAQ}
          fields={[
            {
              name: 'question',
              label: 'Pertanyaan',
              type: 'text',
              placeholder: 'Apa syarat domba qurban?',
              defaultValue: editingFAQ.question,
              required: true,
            },
            {
              name: 'answer',
              label: 'Jawaban',
              type: 'textarea',
              placeholder: 'Domba qurban harus sehat...',
              defaultValue: editingFAQ.answer,
              required: true,
            },
            {
              name: 'display_order',
              label: 'Urutan Tampil',
              type: 'number',
              placeholder: '1',
              defaultValue: editingFAQ.display_order.toString(),
              required: true,
            },
          ]}
        />
      )}
    </section>
  );
}
