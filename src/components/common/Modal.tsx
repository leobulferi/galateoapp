import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useModalTransition } from '../../hooks/useModalTransition';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function Modal({ isOpen, onClose, title, children, className }: ModalProps) {
  const { isClosing, handleClose } = useModalTransition({ onClose });

  useEffect(() => {
    if (isOpen) {
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') handleClose();
      };
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
      
      return () => {
        document.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = '';
      };
    }
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  return (
    <div 
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center p-4",
        "transition-opacity duration-200",
        isClosing ? "opacity-0" : "opacity-100"
      )}
    >
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm" 
        onClick={handleClose}
      />

      {/* Modal */}
      <div 
        className={cn(
          "relative w-full max-w-md transform transition-all duration-200",
          isClosing ? "scale-95" : "scale-100",
          className
        )}
      >
        {/* Background with gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/80 backdrop-blur-xl rounded-2xl" />

        {/* Content */}
        <div className="relative bg-transparent rounded-2xl p-8 shadow-xl">
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute right-4 top-4 p-2 rounded-full bg-white/5 hover:bg-white/10 
                     transition-colors group"
          >
            <X className="h-4 w-4 text-white/60 group-hover:text-white/90" />
          </button>

          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-white text-center">{title}</h2>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}