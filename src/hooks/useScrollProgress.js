import { useEffect, useState } from 'react';

export function useScrollProgress() {
  const [scrollState, setScrollState] = useState({
    progress: 0,
    isScrolled: false,
    showBackToTop: false
  });

  useEffect(() => {
    let rafId = null;

    const updateScroll = () => {
      rafId = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      setScrollState({
        progress,
        isScrolled: scrollTop > 24,
        showBackToTop: scrollTop > 480
      });
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return scrollState;
}
