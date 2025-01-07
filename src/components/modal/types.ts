export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: keyof typeof import('./constants').MODAL_CONSTANTS.SIZES;
  className?: string;
}

export interface ModalActionsProps {
  children: React.ReactNode;
  className?: string;
}

export interface UseModalProps {
  onClose: () => void;
  duration?: number;
}