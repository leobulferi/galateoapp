import { useState, useEffect, useCallback } from 'react';
import { MODAL_CONSTANTS } from './constants';
import type { UseModalProps } from './types';

export function useModal({ 
  onClose, 
  duration = MODAL_CONSTANTS.ANIMATION_DURATION 
}: UseModalProps) {
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, duration);
  }, [onClose, duration]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [handleClose]);

  return { isClosing, handleClose };
}