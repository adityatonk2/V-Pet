import type { CuteEvent } from '@/types';

export const CUTE_EVENTS: CuteEvent[] = [
  { id: 'sunflower', message: 'Oreo found a sunflower seed 🌻', emoji: '🌻' },
  { id: 'fort', message: 'Oreo built a tiny fort 🏠', emoji: '🏠' },
  { id: 'note', message: 'Oreo wrote a note for you ✨', emoji: '✨' },
  { id: 'dance', message: 'Oreo is dancing today 💃', emoji: '💃' },
  { id: 'nap', message: 'Oreo took the most adorable nap 😴', emoji: '😴' },
  { id: 'carrot', message: 'Oreo is hoarding carrots again 🥕', emoji: '🥕' },
  { id: 'wheel', message: 'Oreo ran 10 miles on the wheel 🏃', emoji: '🏃' },
  { id: 'bubbles', message: 'Oreo found soap bubbles and is obsessed 🫧', emoji: '🫧' },
  { id: 'star', message: 'Oreo is wishing on a star for you 🌟', emoji: '🌟' },
  { id: 'cloud', message: 'Oreo thinks that cloud looks like a carrot ☁️', emoji: '☁️' },
  { id: 'music', message: "Oreo hummed a tiny tune today 🎵", emoji: '🎵' },
  { id: 'rainbow', message: 'Oreo spotted a rainbow and thought of you 🌈', emoji: '🌈' },
  { id: 'cookie', message: 'Oreo baked a tiny invisible cookie for you 🍪', emoji: '🍪' },
  { id: 'moon', message: "Oreo talked to the moon about you 🌙", emoji: '🌙' },
  { id: 'letter', message: 'Oreo is writing you a very tiny letter 💌', emoji: '💌' },
];

export function getRandomEvent(): CuteEvent {
  return CUTE_EVENTS[Math.floor(Math.random() * CUTE_EVENTS.length)];
}

// 20% chance of showing an event on app open
export function shouldShowEvent(): boolean {
  return Math.random() < 0.2;
}
