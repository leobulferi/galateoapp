import React, { useEffect } from 'react';

interface AnimatedHeadlineProps {
  words: string[];
  className?: string;
}

export function AnimatedHeadline({ words, className }: AnimatedHeadlineProps) {
  useEffect(() => {
    // Inject keyframes for animations
    const styleTag = document.createElement('style');
    styleTag.innerHTML = `
      @keyframes light-shine {
        0% {
          background-position: -200% 0;
        }
        50% {
          background-position: 200% 0;
        }
        100% {
          background-position: -200% 0;
        }
      }

      @keyframes hover-highlight {
        0% {
          background: rgba(255, 255, 255, 0.1);
        }
        50% {
          background: rgba(255, 255, 255, 0.2);
        }
        100% {
          background: rgba(255, 255, 255, 0.1);
        }
      }
    `;
    document.head.appendChild(styleTag);
  }, []);

  return (
    <h1
      className={`relative text-6xl font-bold mb-4 tracking-tight ${className}`}
      style={{
        display: 'inline-block',
        position: 'relative',
        background: 'linear-gradient(90deg, #4A3D2F, #A48B3A, #D4AF37, #F7D774)',
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        color: 'transparent',
        backgroundSize: '300%',
        animation: 'light-shine 5s ease-in-out infinite',
        cursor: 'pointer',
        transition: 'transform 0.3s ease, filter 0.3s ease',
      }}
      onMouseEnter={(e) => {
        const target = e.currentTarget;
        target.style.transform = 'scale(1.05)';
        target.style.filter = 'brightness(120%)';
      }}
      onMouseLeave={(e) => {
        const target = e.currentTarget;
        target.style.transform = 'scale(1)';
        target.style.filter = 'brightness(100%)';
      }}
    >
      <span style={{ display: 'inline-block', color: '#E6B35A' }}>Search.</span>{' '}
      <span style={{ display: 'inline-block', color: '#ffffff' }}>Match.</span>{' '}
      <span style={{ display: 'inline-block', color: '#D4AF37' }}>Meet.</span>
      {/* Light hover effect */}
      <span
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: -1,
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, rgba(0, 0, 0, 0) 80%)',
          filter: 'blur(15px)',
          animation: 'hover-highlight 3s ease-in-out infinite',
          opacity: 0.6,
        }}
      />
    </h1>
  );
}
