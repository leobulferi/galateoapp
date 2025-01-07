import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { cn } from '../../utils/cn';

interface CreateProfileButtonProps {
  className?: string;
  onAuthRequired?: () => void;
}

export function CreateProfileButton({ 
  className,
  onAuthRequired 
}: CreateProfileButtonProps) {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleClick = () => {
    if (user) {
      navigate('/create-profile');
    } else {
      onAuthRequired?.();
    }
  };

  return (
    <button 
      onClick={handleClick}
      className={cn(
        "inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-gold-light",
        "via-gold to-gold-dark text-background rounded-full font-semibold",
        "hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300",
        "group relative overflow-hidden",
        className
      )}
    >
      <span className="relative z-10">Create My Profile</span>
      <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
    </button>
  );
}