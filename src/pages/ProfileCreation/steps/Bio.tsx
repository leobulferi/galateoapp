import React from 'react';
import { useProfileCreation } from '../../../hooks/useProfileCreation';
import { Button } from '../../../components/ui/Button';
import { Textarea } from '../../../components/ui/Textarea';

export function Bio() {
  const { data, updateData, nextStep } = useProfileCreation();

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Write your bio</h1>
        <p className="text-white/60">Tell potential matches about yourself</p>
      </div>

      <Textarea
        value={data.bio || ''}
        onChange={(e) => updateData({ bio: e.target.value })}
        placeholder="Share something interesting about yourself..."
        maxLength={500}
        rows={6}
      />

      <div className="text-right text-sm text-white/40">
        {(data.bio?.length || 0)}/500
      </div>

      <Button 
        onClick={nextStep}
        disabled={!data.bio?.trim()}
        className="w-full"
      >
        Continue
      </Button>
    </div>
  );
}