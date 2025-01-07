import { useEffect, useState } from 'react';

export function useCarousel(items: string[], duration: number = 20) {
  const [position, setPosition] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition((prev) => (prev + 1) % (items.length * 2));
    }, duration * 1000 / (items.length * 2));

    return () => clearInterval(interval);
  }, [items.length, duration]);

  return position;
}