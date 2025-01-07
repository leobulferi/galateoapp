import React from 'react';
import { MapPin } from 'lucide-react';
import { InviteButton } from './common/InviteButton';
import { cn } from '../utils/cn';

interface MatchCardProps {
  profile: {
    id: number;
    name: string;
    age: number;
    location: string;
    image: string;
    interests: string[];
    description: string;
  };
}

export function MatchCard({ profile }: MatchCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl bg-white/5 border border-white/10 
                   backdrop-blur-sm transition-all duration-300 hover:bg-white/10 
                   hover:border-gold/30">
      {/* Image Container */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={`${profile.image}?w=300&h=300&fit=crop`}
          alt={profile.name}
          className="w-full h-full object-cover transition-transform duration-300 
                   group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="p-3 space-y-2">
        {/* Header */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">
              {profile.name}, {profile.age}
            </h3>
          </div>
          <div className="flex items-center gap-1 text-white/60">
            <MapPin className="w-3 h-3" />
            <span className="text-xs">{profile.location}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-white/80 text-xs leading-relaxed line-clamp-2">
          {profile.description}
        </p>

        {/* Interests */}
        <div className="flex flex-wrap gap-1">
          {profile.interests.slice(0, 3).map((interest, index) => (
            <span
              key={index}
              className="px-2 py-0.5 rounded-full text-xs bg-white/5 border border-white/10 
                       text-white/80"
            >
              {interest}
            </span>
          ))}
        </div>

        <InviteButton profileId={profile.id} />
      </div>
    </div>
  );
}