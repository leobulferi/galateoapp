import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BackButton } from '../../components/common/BackButton';
import { ProfilePreview } from './components/ProfilePreview';
import { useProfile } from '../../hooks/useProfile';

export function ProfilePreviewPage() {
  const navigate = useNavigate();
  const { profile, loading, error } = useProfile();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-white/60">Loading profile...</div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-red-400">Failed to load profile</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-white">
      <BackButton />
      
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gold-light via-gold 
                       to-gold-dark bg-clip-text text-transparent">
            Your Profile
          </h1>
          <p className="text-white/60 mt-2">Review your profile information</p>
        </div>

        <ProfilePreview profile={profile} />

        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => navigate('/create-profile')}
            className="px-6 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 
                     transition-colors"
          >
            Edit Profile
          </button>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-gold-light via-gold 
                     to-gold-dark text-background hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] 
                     transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}