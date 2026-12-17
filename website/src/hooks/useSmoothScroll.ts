import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Enables silky smooth inertia scrolling on the public electronics storefront.
 */
export function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    let frameId = 0;

    function raf(time: number) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }

    frameId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, [enabled]);
}
