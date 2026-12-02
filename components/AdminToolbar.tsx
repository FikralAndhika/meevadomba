'use client';

import { useAdmin } from '@/lib/admin-context';
import { useRouter } from 'next/navigation';
import { Edit, Eye, LogOut, Settings } from 'lucide-react';
import { storage } from '@/lib/storage';

export default function AdminToolbar() {
  const { isAdmin, isEditMode, setIsEditMode } = useAdmin();
  const router = useRouter();

  if (!isAdmin) return null;

  const handleLogout = () => {
    storage.setAdminAuth(false);
    setIsEditMode(false);
    router.push('/');
    window.location.reload();
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-gray-800 text-white rounded-lg shadow-2xl p-4 flex flex-col gap-3">
      <div className="text-sm font-semibold mb-2 pb-2 border-b border-gray-600">
        🔐 Admin Mode
      </div>
      
      <button
        onClick={() => setIsEditMode(!isEditMode)}
        className={`flex items-center gap-2 px-4 py-2 rounded transition ${
          isEditMode
            ? 'bg-green-500 hover:bg-green-600'
            : 'bg-blue-500 hover:bg-blue-600'
        }`}
      >
        {isEditMode ? (
          <>
            <Eye size={18} />
            <span>View Mode</span>
          </>
        ) : (
          <>
            <Edit size={18} />
            <span>Edit Mode</span>
          </>
        )}
      </button>

      <button
        onClick={() => router.push('/admin/dashboard')}
        className="flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded transition"
      >
        <Settings size={18} />
        <span>Dashboard</span>
      </button>

      <button
        onClick={handleLogout}
        className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 rounded transition"
      >
        <LogOut size={18} />
        <span>Logout</span>
      </button>

      {isEditMode && (
        <div className="mt-2 pt-2 border-t border-gray-600 text-xs text-gray-300">
          💡 Klik teks untuk edit
        </div>
      )}
    </div>
  );
}
