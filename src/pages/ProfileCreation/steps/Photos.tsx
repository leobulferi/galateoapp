import React from 'react';
import { useProfileCreation } from '../../../hooks/useProfileCreation';
import { Button } from '../../../components/ui/Button';
import { Plus } from 'lucide-react';

export function Photos() {
  const { data, updateData, nextStep } = useProfileCreation();
  const photos = data.photos || [];

  const handlePhotoUpload = (url: string) => {
    updateData({ photos: [...photos, url] });
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Add your best photos</h1>
        <p className="text-white/60">Show your personality and style</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {photos.map((photo, index) => (
          <div 
            key={index}
            className="aspect-square rounded-lg overflow-hidden bg-white/5"
          >
            <img 
              src={photo} 
              alt={`Photo ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
        
        {photos.length < 6 && (
          <button
            className="aspect-square rounded-lg border-2 border-dashed border-white/20 
                     flex items-center justify-center hover:border-gold/50 transition-colors"
          >
            <Plus className="w-8 h-8 text-white/40" />
          </button>
        )}
      </div>

      <Button 
        onClick={nextStep}
        disabled={photos.length === 0}
        className="w-full"
      >
        Continue
      </Button>
    </div>
  );
}