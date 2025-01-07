import React, { useState } from 'react';
import { Heart, Calendar } from 'lucide-react';

interface Profile {
  id: number;
  name: string;
  age: number;
  location: string;
  image: string;
  description: string;
  interests: string[];
}

interface MatchCardProps {
  profile: Profile;
}

export function MatchCard({ profile }: MatchCardProps) {
  const [invited, setInvited] = useState(false);

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden transition-transform hover:scale-105">
      <img
        src={`${profile.image}?w=400&h=300&fit=crop`}
        alt={profile.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-semibold text-white">
            {profile.name}, {profile.age}
          </h3>
          <span className="text-secondary text-sm">{profile.location}</span>
        </div>
        <p className="text-white/80 text-sm mb-3">{profile.description}</p>
        <div className="flex flex-wrap gap-1 mb-4">
          {profile.interests.map((interest, index) => (
            <span
              key={index}
              className="bg-primary/20 text-primary text-xs px-2 py-1 rounded-full"
            >
              {interest}
            </span>
          ))}
        </div>
        <button
          onClick={() => setInvited(!invited)}
          className={`w-full py-2 rounded-lg flex items-center justify-center gap-2 transition-colors ${
            invited
              ? 'bg-green-500/20 text-green-300'
              : 'bg-primary text-background hover:bg-primary/90'
          }`}
        >
          {invited ? (
            <>
              <Heart className="h-4 w-4" />
              Invited
            </>
          ) : (
            <>
              <Calendar className="h-4 w-4" />
              Invite to Date
            </>
          )}
        </button>
      </div>
    </div>
  );
}