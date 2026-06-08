'use client';

import { useState, useEffect } from 'react';
import type { CuteEvent } from '@/types';
import { getRandomEvent, shouldShowEvent } from '@/lib/events';

export function useEvent() {
  const [activeEvent, setActiveEvent] = useState<CuteEvent | null>(null);

  useEffect(() => {
    // Show a random event shortly after app opens
    const timer = setTimeout(() => {
      if (shouldShowEvent()) {
        setActiveEvent(getRandomEvent());
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const dismissEvent = () => setActiveEvent(null);

  return { activeEvent, dismissEvent };
}
