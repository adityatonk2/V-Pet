import type { OreoState } from '@/types';
import { getDailyMood } from './moods';

const STORAGE_KEY = 'oreo-state-v1';

export function getDefaultState(): OreoState {
  return {
    mood:              getDailyMood(),
    happiness:         100,
    hunger:            50,
    energy:            80,
    lastInteraction:   new Date().toISOString(),
    lastTreatTime:     '',
    memories:          [],
    chatHistory:       [],
    lastMoodUpdate:    new Date().toDateString(),
    consecutiveDays:   1,
    totalVisits:       1,
    lastVisitDate:     new Date().toDateString(),
    totalInteractions: 0,
    seenEventIds:      [],
  };
}

export function loadState(): OreoState {
  if (typeof window === 'undefined') return getDefaultState();

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();

    const saved = JSON.parse(raw) as OreoState;

    // ── Time-based decay ──────────────────────────────────────────────────
    const now  = new Date();
    const last = new Date(saved.lastInteraction);
    const hoursPassed = (now.getTime() - last.getTime()) / (1000 * 60 * 60);

    // Hunger rises ~5/h (max +50), happiness falls ~2/h (min 10)
    saved.hunger    = Math.min(100, saved.hunger    + hoursPassed * 5);
    saved.happiness = Math.max(10,  saved.happiness - hoursPassed * 2);

    // Energy recovers ~5/h while resting (capped at 100)
    saved.energy = Math.min(100, (saved.energy ?? 80) + hoursPassed * 5);

    // Backwards-compat: fill in fields added after initial release
    if (!saved.lastTreatTime) saved.lastTreatTime = '';

    // ── Daily mood update ─────────────────────────────────────────────────
    const todayStr = now.toDateString();
    if (saved.lastMoodUpdate !== todayStr) {
      saved.mood          = getDailyMood();
      saved.lastMoodUpdate = todayStr;
    }

    // ── Streak tracking ───────────────────────────────────────────────────
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);

    if (saved.lastVisitDate !== todayStr) {
      saved.consecutiveDays =
        saved.lastVisitDate === yesterday.toDateString()
          ? saved.consecutiveDays + 1
          : 1;
      saved.totalVisits  += 1;
      saved.lastVisitDate = todayStr;
    }

    return saved;
  } catch {
    return getDefaultState();
  }
}

export function saveState(state: OreoState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota exceeded — fail silently
  }
}

export function clearState(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}
