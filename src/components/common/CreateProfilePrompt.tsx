import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button';

interface CreateProfilePromptProps {
  onClose: () => void;
}

export function CreateProfilePrompt({ onClose }: CreateProfilePromptProps) {
  const navigate = useNavigate();

  return (
    <div className="space-y-4 text-center p-4 bg-white/5 rounded-lg border border-white/10">
      <p className="text-white/80">
        To invite someone to a date, you need to create a profile first.
      </p>
      <div className="flex gap-2 justify-center">
        <Button 
          variant="secondary"
          onClick={onClose}
        >
          Cancel
        </Button>
        <Button
          onClick={() => navigate('/create-profile')}
        >
          Create Profile
        </Button>
      </div>
    </div>
  );
}