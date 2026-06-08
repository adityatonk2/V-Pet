'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import type { OreoState, Memory, FloatingBadgeData } from '@/types';
import { loadState, saveState } from '@/lib/storage';
import { getMoodFromHungerHappiness } from '@/lib/moods';
import { shouldShowLoveNote, getRandomLoveNote } from '@/lib/loveNotes';
import { clamp, generateId } from '@/lib/utils';

export function useOreo() {
  const [state, setState] = useState<OreoState | null>(null);
  const [badges, setBadges] = useState<FloatingBadgeData[]>([]);
  const [loveNote, setLoveNote] = useState<string | null>(null);
  const [isPetting, setIsPetting]   = useState(false);
  const [isFeeding, setIsFeeding]   = useState(false);
  const [isPlaying, setIsPlaying]   = useState(false);
  const [isGrooming, setIsGrooming] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout>>(null);
  const TREAT_COOLDOWN_MS = 3 * 60 * 60 * 1000;

  // Hydrate from localStorage on mount
  useEffect(() => {
    const loaded = loadState();
    setState(loaded);
  }, []);

  // Debounced save
  const persistState = useCallback((s: OreoState) => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => saveState(s), 400);
  }, []);

  const addBadge = useCallback(
    (message: string, type: FloatingBadgeData['type']) => {
      const id = generateId();
      const x = 30 + Math.random() * 40;
      const y = 20 + Math.random() * 30;
      setBadges((prev) => [...prev, { id, message, type, x, y }]);
      setTimeout(() => {
        setBadges((prev) => prev.filter((b) => b.id !== id));
      }, 2500);
    },
    [],
  );

  const interact = useCallback(
    (updater: (s: OreoState) => Partial<OreoState>) => {
      setState((prev) => {
        if (!prev) return prev;
        const updates = updater(prev);
        const next: OreoState = {
          ...prev,
          ...updates,
          lastInteraction: new Date().toISOString(),
          totalInteractions: prev.totalInteractions + 1,
        };
        // Recompute live mood
        next.mood = getMoodFromHungerHappiness(next.hunger, next.happiness, next.mood, next.energy);
        persistState(next);
        return next;
      });

      if (shouldShowLoveNote()) {
        setTimeout(() => setLoveNote(getRandomLoveNote()), 800);
      }
    },
    [persistState],
  );

  const feed = useCallback(() => {
    setIsFeeding(true);
    setTimeout(() => setIsFeeding(false), 1000);
    addBadge('-15 hunger 🥕', 'hunger');
    addBadge('+10 happiness ✨', 'happiness');
    interact((s) => ({
      hunger: clamp(s.hunger - 15, 0, 100),
      happiness: clamp(s.happiness + 10, 0, 100),
    }));
  }, [interact, addBadge]);

  const pet = useCallback(() => {
    setIsPetting(true);
    setTimeout(() => setIsPetting(false), 1200);
    addBadge('+15 happiness ❤️', 'happiness');
    interact((s) => ({
      happiness: clamp(s.happiness + 15, 0, 100),
    }));
  }, [interact, addBadge]);

  const play = useCallback(() => {
    setIsPlaying(true);
    setTimeout(() => setIsPlaying(false), 1800);
    addBadge('+20 happiness 🎮', 'happiness');
    addBadge('-25 energy ⚡', 'hunger');
    interact((s) => ({
      happiness: clamp(s.happiness + 20, 0, 100),
      hunger:    clamp(s.hunger + 8, 0, 100),
      energy:    clamp((s.energy ?? 80) - 25, 0, 100),
    }));
  }, [interact, addBadge]);

  const groom = useCallback(() => {
    setIsGrooming(true);
    setTimeout(() => setIsGrooming(false), 1500);
    addBadge('+15 happiness 🪮', 'happiness');
    interact((s) => ({
      happiness: clamp(s.happiness + 15, 0, 100),
    }));
  }, [interact, addBadge]);

  const treat = useCallback(() => {
    if (!state) return;
    const now = Date.now();
    const lastTreat = state.lastTreatTime ? new Date(state.lastTreatTime).getTime() : 0;
    if (now - lastTreat < TREAT_COOLDOWN_MS) return;
    addBadge('+25 happiness 🍓', 'happiness');
    addBadge('-10 hunger 🍬', 'hunger');
    interact((s) => ({
      happiness:     clamp(s.happiness + 25, 0, 100),
      hunger:        clamp(s.hunger - 10, 0, 100),
      lastTreatTime: new Date().toISOString(),
    }));
  }, [state, interact, addBadge, TREAT_COOLDOWN_MS]);

  const addMemory = useCallback(
    (key: string, value: string) => {
      interact((s) => {
        const existing = s.memories.findIndex(
          (m) => m.key.toLowerCase() === key.toLowerCase(),
        );
        const memory: Memory = {
          id: generateId(),
          key,
          value,
          createdAt: new Date().toISOString(),
        };
        const memories =
          existing >= 0
            ? s.memories.map((m, i) => (i === existing ? memory : m))
            : [...s.memories, memory];
        return { memories };
      });
    },
    [interact],
  );

  const removeMemory = useCallback(
    (id: string) => {
      setState((prev) => {
        if (!prev) return prev;
        const next = { ...prev, memories: prev.memories.filter((m) => m.id !== id) };
        persistState(next);
        return next;
      });
    },
    [persistState],
  );

  const addChatMessage = useCallback(
    (role: 'user' | 'oreo', content: string) => {
      setState((prev) => {
        if (!prev) return prev;
        const msg = {
          id: generateId(),
          role,
          content,
          timestamp: new Date().toISOString(),
        };
        const chatHistory = [...prev.chatHistory, msg].slice(-100);
        const next = { ...prev, chatHistory };
        persistState(next);
        return next;
      });
    },
    [persistState],
  );

  const dismissLoveNote = useCallback(() => setLoveNote(null), []);

  const treatCooldownSec = state?.lastTreatTime
    ? Math.max(0, Math.round((new Date(state.lastTreatTime).getTime() + TREAT_COOLDOWN_MS - Date.now()) / 1000))
    : 0;

  return {
    state,
    badges,
    loveNote,
    isPetting,
    isFeeding,
    isPlaying,
    isGrooming,
    treatCooldownSec,
    feed,
    pet,
    play,
    groom,
    treat,
    addMemory,
    removeMemory,
    addChatMessage,
    dismissLoveNote,
  };
}
