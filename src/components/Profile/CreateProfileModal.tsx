import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal } from '../modal/Modal';
import { ModalActions } from '../modal/ModalActions';
import { Button } from '../ui/Button';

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

        <ModalActions>
          <Button 
            variant="secondary"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            onClick={handleCreateProfile}
          >
            Create Profile
          </Button>
        </ModalActions>
      </div>
    </Modal>
  );
}