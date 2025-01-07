import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useAuthModal } from '../contexts/AuthModalContext';

export function useAuthRedirect() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { returnPath, closeAuthModal } = useAuthModal();

  useEffect(() => {
    if (user && returnPath) {
      closeAuthModal();
      navigate(returnPath);
    }
  }, [user, returnPath, navigate, closeAuthModal]);
}