import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { cn } from '../utils/cn';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  animation?: 'fade-in-up' | 'fade-in-left' | 'fade-in-right' | 'scale-in';
  stagger?: boolean;
  threshold?: number;
  rootMargin?: string;
}

export function AnimatedSection({
  children,
  className,
  animation = 'fade-in-up',
  stagger = false,
  threshold = 0.1,
  rootMargin = '0px'
}: AnimatedSectionProps) {
  const { elementRef, isVisible } = useIntersectionObserver({ threshold, rootMargin });

  return (
    <div
      ref={elementRef}
      className={cn(
        'animate-on-scroll',
        animation,
        stagger && 'stagger-children',
        isVisible && 'is-visible',
        className
      )}
    >
      {children}
    </div>
  );
}