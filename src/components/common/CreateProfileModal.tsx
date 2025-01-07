import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal } from './Modal';

interface CreateProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateProfileModal({ isOpen, onClose }: CreateProfileModalProps) {
  const navigate = useNavigate();

  const handleCreateProfile = () => {
    onClose();
    navigate('/create-profile');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create Your Profile"
    >
      <div className="text-center space-y-6">
        <p className="text-white/60">
          To invite someone to a date, you'll need to create your profile first. 
          This helps ensure meaningful connections!
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-white/10 text-white font-medium rounded-lg 
                     hover:bg-white/20 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleCreateProfile}
            className="px-6 py-2.5 bg-gradient-to-r from-gold-light via-gold to-gold-dark 
                     text-background font-medium rounded-lg transition-all
                     hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
          >
            Create Profile
          </button>
        </div>
      </div>
    </Modal>
  );
}