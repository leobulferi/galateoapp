import React from 'react';
import { User, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { cn } from '../../utils/cn';

export function UserProfile() {
  const { user, signOut } = useAuth();
  const [isOpen, setIsOpen] = React.useState(false);

  if (!user) return null;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 
                 hover:bg-white/10 border border-white/10 transition-all duration-300"
      >
        <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
          {user.photoURL ? (
            <img 
              src={user.photoURL} 
              alt={user.displayName || 'User'} 
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <User className="w-4 h-4 text-gold" />
          )}
        </div>
        <span className="text-sm text-white/80">
          {user.displayName || 'User'}
        </span>
      </button>

      {/* Dropdown Menu */}
      <div className={cn(
        "absolute right-0 top-full mt-2 w-48 rounded-xl bg-white/10 backdrop-blur-lg border border-white/10",
        "transform transition-all duration-200",
        isOpen 
          ? "opacity-100 translate-y-0" 
          : "opacity-0 translate-y-2 pointer-events-none"
      )}>
        <div className="p-2 space-y-1">
          <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-white/80 
                         hover:bg-white/10 transition-colors">
            <Settings className="w-4 h-4" />
            Settings
          </button>
          <button 
            onClick={signOut}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-white/80 
                     hover:bg-white/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}