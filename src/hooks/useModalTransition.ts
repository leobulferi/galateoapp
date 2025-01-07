import { useState, useCallback } from 'react';

interface UseModalTransitionProps {
  onClose: () => void;
  duration?: number;
}

export function useModalTransition({ onClose, duration = 200 }: UseModalTransitionProps) {
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, duration);
  }, [onClose, duration]);

  return {
    isClosing,
    handleClose
  };
}