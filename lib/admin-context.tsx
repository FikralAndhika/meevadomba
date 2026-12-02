'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { storage } from './storage';

interface AdminContextType {
  isAdmin: boolean;
  isEditMode: boolean;
  setIsEditMode: (value: boolean) => void;
  checkAuth: () => void;
}

const AdminContext = createContext<AdminContextType>({
  isAdmin: false,
  isEditMode: false,
  setIsEditMode: () => {},
  checkAuth: () => {},
});

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  const checkAuth = () => {
    const auth = storage.checkAdminAuth();
    setIsAdmin(auth);
    if (!auth) {
      setIsEditMode(false);
    }
  };

  useEffect(() => {
    checkAuth();
    // Auth check hanya sekali saat mount
    // Tidak perlu interval karena admin status jarang berubah
  }, []);

  return (
    <AdminContext.Provider value={{ isAdmin, isEditMode, setIsEditMode, checkAuth }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  return useContext(AdminContext);
}
