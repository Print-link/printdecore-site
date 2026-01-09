import { useState, useEffect } from 'react';

interface UseScrollReturn {
  isScrolled: boolean;
  scrollY: number;
  scrollDirection: 'up' | 'down';
}

/**
 * Custom hook to track scroll position and direction
 * Used for animated sticky headers
 */
export function useScroll(threshold: number = 50): UseScrollReturn {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up');

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateScroll = () => {
      const currentScrollY = window.scrollY;
      
      setScrollY(currentScrollY);
      setIsScrolled(currentScrollY > threshold);
      setScrollDirection(currentScrollY > lastScrollY ? 'down' : 'up');
      
      lastScrollY = currentScrollY > 0 ? currentScrollY : 0;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll(); // Initial call

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [threshold]);

  return { isScrolled, scrollY, scrollDirection };
}

