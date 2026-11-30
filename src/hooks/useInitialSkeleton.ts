import { useEffect, useState } from 'react';

export function useInitialSkeleton(delayMs = 450): boolean {
  const [isLoading, setIsLoading] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });

  useEffect(() => {
    if (!isLoading) return;
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [delayMs, isLoading]);

  return isLoading;
}
