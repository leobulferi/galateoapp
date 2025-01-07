import React, { useState } from 'react';
import { Calendar, Heart } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useAuthModal } from '../../contexts/AuthModalContext';
import { useProfile } from '../../hooks/useProfile';
import { CreateProfileModal } from '../profile/CreateProfileModal';
import { cn } from '../../utils/cn';

interface InviteButtonProps {
  profileId: number;
  className?: string;
}

export function InviteButton({ profileId, className }: InviteButtonProps) {
  const [invited, setInvited] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const { user } = useAuth();
  const { profile } = useProfile();
  const { openAuthModal, setReturnPath } = useAuthModal();

  const handleInviteClick = async () => {
    if (!user) {
      setReturnPath(window.location.pathname);
      openAuthModal();
      return;
    }

    if (!profile?.profile_status || profile.profile_status === 'incomplete') {
      setShowProfileModal(true);
      return;
    }

    setInvited(true);
  };

  return (
    <>
      <button
        onClick={handleInviteClick}
        className={cn(
          "w-full py-1.5 rounded-lg text-sm font-medium transition-all duration-300",
          "flex items-center justify-center gap-2",
          invited
            ? "bg-green-500/20 text-green-300 border border-green-500/30"
            : "bg-gradient-to-r from-gold-light via-gold to-gold-dark text-background hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]",
          className
        )}
      >
        {invited ? (
          <>
            <Heart className="w-4 h-4" />
            Invited
          </>
        ) : (
          <>
            <Calendar className="w-4 h-4" />
            Invite to Date
          </>
        )}
      </button>

      <CreateProfileModal 
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
      />
    </>
  );
}