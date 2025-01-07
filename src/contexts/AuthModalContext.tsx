import React, { createContext, useContext, useState } from 'react';
import { AuthModal } from '../components/Auth/AuthModal';

interface AuthModalContextType {
  isOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  returnPath: string | null;
  setReturnPath: (path: string | null) => void;
}

const AuthModalContext = createContext<AuthModalContextType | null>(null);

export function AuthModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [returnPath, setReturnPath] = useState<string | null>(null);

  const openAuthModal = () => setIsOpen(true);
  const closeAuthModal = () => {
    setIsOpen(false);
    setReturnPath(null);
  };

  const value = {
    isOpen,
    openAuthModal,
    closeAuthModal,
    returnPath,
    setReturnPath
  };

  return (
    <AuthModalContext.Provider value={value}>
      {children}
      <AuthModal isOpen={isOpen} onClose={closeAuthModal} />
    </AuthModalContext.Provider>
  );
}

export const useAuthModal = () => {
  const context = useContext(AuthModalContext);
  if (!context) {
    throw new Error('useAuthModal must be used within an AuthModalProvider');
  }
  return context;
};