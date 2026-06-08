export type Mood = 'happy' | 'sleepy' | 'playful' | 'excited' | 'hungry' | 'dramatic';

export interface Memory {
  id: string;
  key: string;
  value: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'oreo';
  content: string;
  timestamp: string;
}

export interface OreoState {
  mood: Mood;
  happiness: number;
  hunger: number;
  energy: number;          // 0-100 — depletes with play, recovers over time
  lastInteraction: string;
  lastTreatTime: string;   // ISO string — used for 3-hour treat cooldown
  memories: Memory[];
  chatHistory: ChatMessage[];
  lastMoodUpdate: string;
  consecutiveDays: number;
  totalVisits: number;
  lastVisitDate: string;
  totalInteractions: number;
  seenEventIds: string[];
}

export interface FloatingBadgeData {
  id: string;
  message: string;
  type: 'happiness' | 'hunger' | 'love' | 'event';
  x: number;
  y: number;
}

export interface CuteEvent {
  id: string;
  message: string;
  emoji: string;
}

export interface MoodConfig {
  label: string;
  emoji: string;
  description: string;
  color: string;
  animationSpeed: number;
}

export interface LoveNote {
  id: string;
  message: string;
}
