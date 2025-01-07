import React from 'react';
import { User, Mail, MapPin } from 'lucide-react';
import { useProfileCreation } from '../../../hooks/useProfileCreation';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';

export function BasicInfo() {
  const { data, updateData, nextStep } = useProfileCreation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep();
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-gold-light via-gold 
                     to-gold-dark bg-clip-text text-transparent">
          Let's Get Started
        </h1>
        <p className="text-white/60">Tell us about yourself</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/30" />
            <Input
              placeholder="Full Name"
              value={data.name}
              onChange={(e) => updateData({ name: e.target.value })}
              className="pl-11"
            />
          </div>

          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/30" />
            <Input
              type="number"
              placeholder="Age"
              value={data.age}
              onChange={(e) => updateData({ age: e.target.value })}
              className="pl-11"
            />
          </div>

          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/30" />
            <Input
              placeholder="City"
              value={data.location}
              onChange={(e) => updateData({ location: e.target.value })}
              className="pl-11"
            />
          </div>
        </div>

        <Button 
          type="submit"
          className="w-full bg-gradient-to-r from-gold-light via-gold to-gold-dark 
                   hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300"
        >
          Continue
        </Button>
      </form>
    </div>
  );
}