import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { AuthModal } from '../Auth/AuthModal';
import { UserProfile } from '../Auth/UserProfile';
import { cn } from '../../utils/cn';

interface HeaderProps {
  showReset?: boolean;
  onReset?: () => void;
  isChatActive?: boolean;
}

const navItems = [
  { label: 'About', href: '/about' },
  { label: 'Security', href: '/security' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Pricing', href: '/pricing' }
];

export function Header({ showReset, onReset, isChatActive }: HeaderProps) {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled 
            ? "bg-background/80 backdrop-blur-md border-b border-white/10 py-2"
            : "bg-transparent py-3"
        )}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between">
            {isChatActive ? (
              <>
                <Link to="/" className="flex-shrink-0">
                  <Logo />
                </Link>
                <button
                  onClick={onReset}
                  className="p-2 text-white/70 hover:text-white transition-colors rounded-full
                           hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </>
            ) : (
              <>
                <Link to="/">
                  <Logo />
                </Link>

                <nav className="hidden md:flex items-center gap-6">
                  {navItems.map((item) => (
                    <Link
                      key={item.label}
                      to={item.href}
                      className="text-sm text-white/70 hover:text-gold-light transition-colors px-2 py-1"
                    >
                      {item.label}
                    </Link>
                  ))}
                  
                  {user ? (
                    <UserProfile />
                  ) : (
                    <button
                      onClick={() => setIsAuthModalOpen(true)}
                      className="ml-4 px-4 py-1.5 rounded-full bg-gradient-to-r from-gold-light via-gold 
                               to-gold-dark text-background text-sm font-medium hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] 
                               transition-all duration-300"
                    >
                      Sign In
                    </button>
                  )}
                </nav>

                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="md:hidden p-2 text-white/70 hover:text-white"
                >
                  {isMobileMenuOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </button>
              </>
            )}
          </div>

          {!isChatActive && (
            <div
              className={cn(
                "md:hidden absolute left-0 right-0 top-full px-4 py-3 bg-background/95 backdrop-blur-md border-b border-white/10",
                "transition-all duration-300 transform",
                isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
              )}
            >
              <nav className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-white/70 hover:text-gold-light transition-colors py-2"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          )}
        </div>
      </header>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      <div className="h-16" />
    </>
  );
}