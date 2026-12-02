'use client';

// Image Input Component with Auto-Compression
// Updated for Vercel deployment - 2026-12-02
import { useState } from 'react';
import { X, Upload, Link as LinkIcon } from 'lucide-react';

interface ImageInputProps {
  images: string[];
  onChange: (images: string[]) => void;
}

export default function ImageInput({ images, onChange }: ImageInputProps) {
  const [newImageUrl, setNewImageUrl] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Convert image to base64 with compression
  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          // Create canvas for compression
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          
          // Max dimensions (reduce from original if too large)
          const MAX_WIDTH = 1200;
          const MAX_HEIGHT = 1200;
          
          let width = img.width;
          let height = img.height;
          
          // Calculate new dimensions
          if (width > height) {
            if (width > MAX_WIDTH) {
              height = height * (MAX_WIDTH / width);
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width = width * (MAX_HEIGHT / height);
              height = MAX_HEIGHT;
            }
          }
          
          canvas.width = width;
          canvas.height = height;
          
          // Draw and compress
          ctx?.drawImage(img, 0, 0, width, height);
          
          // Compress to JPEG with 0.7 quality (good balance)
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
          resolve(compressedBase64);
        };
        img.onerror = reject;
        img.src = e.target?.result as string;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // Direct file upload handler - saves as base64
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);

    try {
      const newUrls: string[] = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // Check file size (max 5MB original file)
        if (file.size > 5 * 1024 * 1024) {
          alert(`Foto ${file.name} terlalu besar (max 5MB). Silakan gunakan foto yang lebih kecil.`);
          continue;
        }

        // Convert to base64 with auto-compression
        const base64 = await convertToBase64(file);
        
        // Check compressed size (should be <500KB base64)
        const sizeKB = Math.round((base64.length * 3) / 4 / 1024);
        console.log(`Foto ${file.name}: ${Math.round(file.size/1024)}KB → ${sizeKB}KB (compressed)`);
        
        newUrls.push(base64);
      }

      if (newUrls.length > 0) {
        onChange([...images, ...newUrls]);
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Gagal upload foto. Silakan coba lagi.');
    } finally {
      setUploading(false);
      // Reset input
      if (e.target) {
        e.target.value = '';
      }
    }
  };

  const addImageUrl = () => {
    if (newImageUrl.trim()) {
      onChange([...images, newImageUrl.trim()]);
      setNewImageUrl('');
      setShowUrlInput(false);
    }
  };

  const removeImage = (index: number) => {
    onChange(images.filter((_, i) => i !== index));
  };

  const moveImage = (index: number, direction: 'up' | 'down') => {
    const newImages = [...images];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (newIndex >= 0 && newIndex < images.length) {
      [newImages[index], newImages[newIndex]] = [newImages[newIndex], newImages[index]];
      onChange(newImages);
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">
        Foto Domba
      </label>

      {/* Image Preview Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {images.map((imageUrl, index) => (
          <div key={index} className="relative group">
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 border-gray-200">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={`Foto ${index + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    if (target.nextSibling) {
                      (target.nextSibling as HTMLElement).style.display = 'flex';
                    }
                  }}
                />
              ) : null}
              <div className="w-full h-full flex items-center justify-center text-4xl" style={{ display: imageUrl ? 'none' : 'flex' }}>
                🐑
              </div>
            </div>
            
            {/* Image Controls */}
            <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
              {index > 0 && (
                <button
                  type="button"
                  onClick={() => moveImage(index, 'up')}
                  className="bg-blue-500 text-white p-1 rounded hover:bg-blue-600 text-xs"
                  title="Geser kiri"
                >
                  ←
                </button>
              )}
              {index < images.length - 1 && (
                <button
                  type="button"
                  onClick={() => moveImage(index, 'down')}
                  className="bg-blue-500 text-white p-1 rounded hover:bg-blue-600 text-xs"
                  title="Geser kanan"
                >
                  →
                </button>
              )}
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="bg-red-500 text-white p-1 rounded hover:bg-red-600"
                title="Hapus"
              >
                <X size={14} />
              </button>
            </div>

            {/* Primary Badge */}
            {index === 0 && (
              <div className="absolute bottom-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                Utama
              </div>
            )}

            {/* Image Number */}
            <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
              #{index + 1}
            </div>
          </div>
        ))}

        {/* Upload Button (Primary) */}
        <label className="aspect-square bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border-2 border-dashed border-blue-300 flex flex-col items-center justify-center cursor-pointer hover:from-blue-100 hover:to-blue-200 hover:border-blue-400 transition">
          <input
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/webp"
            multiple
            onChange={handleFileUpload}
            disabled={uploading}
            className="hidden"
          />
          {uploading ? (
            <>
              <div className="animate-spin text-3xl mb-2">⏳</div>
              <p className="text-sm font-semibold text-blue-700">Uploading...</p>
            </>
          ) : (
            <>
              <Upload size={32} className="text-blue-500 mb-2" />
              <p className="text-sm font-semibold text-blue-700">Upload Foto</p>
              <p className="text-xs text-blue-600 mt-1">Dari Laptop/HP</p>
            </>
          )}
        </label>

        {/* URL Input Button (Secondary) */}
        <button
          type="button"
          className="aspect-square bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 hover:border-gray-400 transition"
          onClick={() => setShowUrlInput(true)}
        >
          <LinkIcon size={28} className="text-gray-400 mb-2" />
          <p className="text-xs text-gray-600 text-center px-2">Paste URL</p>
          <p className="text-xs text-gray-500 mt-1">(Opsional)</p>
        </button>
      </div>

      {/* URL Input (Optional) */}
      {showUrlInput && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            URL Gambar (dari internet)
          </label>
          <div className="flex gap-2">
            <input
              type="url"
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addImageUrl();
                } else if (e.key === 'Escape') {
                  setShowUrlInput(false);
                  setNewImageUrl('');
                }
              }}
            />
            <button
              type="button"
              onClick={addImageUrl}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              Tambah
            </button>
            <button
              type="button"
              onClick={() => {
                setShowUrlInput(false);
                setNewImageUrl('');
              }}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
            >
              Batal
            </button>
          </div>
          <p className="text-xs text-gray-600 mt-2">
            Paste URL foto dari internet (ImgBB, Cloudinary, dll)
          </p>
        </div>
      )}

      {/* Instructions */}
      {images.length === 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
            <Upload size={18} />
            Cara Upload Foto:
          </p>
          <div className="space-y-2 text-sm text-blue-800">
            <div className="flex items-start gap-2">
              <span className="font-bold">📱</span>
              <div>
                <p className="font-semibold">Dari HP:</p>
                <p className="text-xs">Klik &quot;Upload Foto&quot; → Ambil foto atau pilih dari galeri</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="font-bold">💻</span>
              <div>
                <p className="font-semibold">Dari Laptop:</p>
                <p className="text-xs">Klik &quot;Upload Foto&quot; → Pilih file (JPG/PNG/WEBP)</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="font-bold">🔢</span>
              <div>
                <p className="font-semibold">Multiple Upload:</p>
                <p className="text-xs">Tekan Ctrl (Windows) atau Cmd (Mac) sambil pilih banyak foto</p>
              </div>
            </div>
          </div>
          <div className="mt-3 p-2 bg-yellow-50 rounded border border-yellow-200">
            <p className="text-xs text-yellow-800">
              ⚠️ Max 5MB per foto. Kalau foto lebih besar, kompres dulu di <a href="https://tinypng.com" target="_blank" rel="noopener noreferrer" className="underline">TinyPNG.com</a>
            </p>
          </div>
        </div>
      )}

      {/* Tips */}
      {images.length > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-800">
          <p className="font-semibold mb-1">✅ Berhasil!</p>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li>Foto pertama = foto utama di katalog</li>
            <li>Gunakan ← → untuk ubah urutan</li>
            <li>Foto disimpan langsung, tidak perlu koneksi internet</li>
            <li>Jangan lupa klik &quot;Simpan&quot; di bawah!</li>
          </ul>
        </div>
      )}
    </div>
  );
}
