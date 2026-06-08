import type { Mood, MoodConfig } from '@/types';

export const MOOD_CONFIGS: Record<Mood, MoodConfig> = {
  happy: {
    label: 'Happy',
    emoji: '😊',
    description: 'Oreo is feeling wonderful today!',
    color: 'text-yellow-500',
    animationSpeed: 1.2,
  },
  sleepy: {
    label: 'Sleepy',
    emoji: '😴',
    description: 'Oreo needs a tiny nap...',
    color: 'text-indigo-400',
    animationSpeed: 0.5,
  },
  playful: {
    label: 'Playful',
    emoji: '🎉',
    description: 'Oreo wants to play right now!',
    color: 'text-pink-500',
    animationSpeed: 1.5,
  },
  excited: {
    label: 'Excited',
    emoji: '✨',
    description: 'Oreo is bouncing off the walls!',
    color: 'text-orange-400',
    animationSpeed: 2.0,
  },
  hungry: {
    label: 'Hungry',
    emoji: '🥕',
    description: 'Oreo wants snacks immediately.',
    color: 'text-red-400',
    animationSpeed: 0.8,
  },
  dramatic: {
    label: 'Dramatic',
    emoji: '🎭',
    description: 'Oreo is having a very dramatic day.',
    color: 'text-purple-500',
    animationSpeed: 1.0,
  },
};

const MOODS: Mood[] = ['happy', 'sleepy', 'playful', 'excited', 'hungry', 'dramatic'];

export function getDailyMood(): Mood {
  // Seed mood by day so it's consistent throughout the day
  const today = new Date().toDateString();
  let hash = 0;
  for (let i = 0; i < today.length; i++) {
    hash = (hash * 31 + today.charCodeAt(i)) >>> 0;
  }
  return MOODS[hash % MOODS.length];
}

export function getMoodConfig(mood: Mood): MoodConfig {
  return MOOD_CONFIGS[mood];
}

export function getMoodFromHungerHappiness(
  hunger: number,
  happiness: number,
  baseMood: Mood,
  energy = 100,
): Mood {
  if (hunger > 80) return 'hungry';
  if (happiness < 20) return 'dramatic';
  if (energy < 20) return 'sleepy';                          // drained from play
  if (happiness > 80 && hunger < 30 && energy > 50) return 'excited';
  return baseMood;
}
