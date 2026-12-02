'use client';

import { useState, useRef, useEffect } from 'react';
import { useAdmin } from '@/lib/admin-context';
import { Edit2, Check, X } from 'lucide-react';

interface EditableTextProps {
  value: string;
  onSave: (newValue: string) => void;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  multiline?: boolean;
  placeholder?: string;
}

export default function EditableText({
  value,
  onSave,
  className = '',
  as = 'p',
  multiline = false,
  placeholder = 'Click to edit...'
}: EditableTextProps) {
  const { isEditMode } = useAdmin();
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    setTempValue(value);
  }, [value]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (tempValue.trim() !== value) {
      onSave(tempValue.trim());
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempValue(value);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !multiline) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    } else if (e.key === 'Enter' && multiline && e.ctrlKey) {
      handleSave();
    }
  };

  if (!isEditMode) {
    const Tag = as;
    return <Tag className={className}>{value}</Tag>;
  }

  if (isEditing) {
    return (
      <div className="relative inline-block w-full">
        {multiline ? (
          <textarea
            ref={inputRef as React.RefObject<HTMLTextAreaElement>}
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className={`${className} border-2 border-blue-500 rounded px-2 py-1 w-full min-h-[100px] bg-white text-gray-900`}
            placeholder={placeholder}
          />
        ) : (
          <input
            ref={inputRef as React.RefObject<HTMLInputElement>}
            type="text"
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className={`${className} border-2 border-blue-500 rounded px-2 py-1 w-full bg-white text-gray-900`}
            placeholder={placeholder}
          />
        )}
        <div className="absolute -right-16 top-0 flex gap-1">
          <button
            onClick={handleSave}
            className="bg-green-500 text-white p-2 rounded hover:bg-green-600"
            title="Save (Enter)"
          >
            <Check size={16} />
          </button>
          <button
            onClick={handleCancel}
            className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
            title="Cancel (Esc)"
          >
            <X size={16} />
          </button>
        </div>
        {multiline && (
          <div className="text-xs text-gray-500 mt-1">
            Ctrl+Enter to save, Esc to cancel
          </div>
        )}
      </div>
    );
  }

  const Tag = as;
  return (
    <div
      className="relative inline-block group cursor-pointer w-full"
      onClick={() => setIsEditing(true)}
    >
      <Tag className={`${className} transition-all group-hover:bg-blue-50 group-hover:outline group-hover:outline-2 group-hover:outline-blue-300 rounded px-2 py-1`}>
        {value}
      </Tag>
      <div className="absolute -right-8 top-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <Edit2 size={16} className="text-blue-500" />
      </div>
    </div>
  );
}
