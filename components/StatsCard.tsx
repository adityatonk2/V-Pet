'use client';

import { motion } from 'framer-motion';
import type { Mood } from '@/types';
import { getMoodConfig } from '@/lib/moods';

interface StatsCardProps {
  mood: Mood;
  happiness: number;
  hunger: number;
}

function StatBar({
  label,
  value,
  color,
  emoji,
  invert,
}: {
  label: string;
  value: number;
  color: string;
  emoji: string;
  invert?: boolean;
}) {
  // For hunger: low is good (green), high is bad (red)
  const displayValue = invert ? 100 - value : value;
  const barColor =
    displayValue > 66
      ? 'from-green-400 to-emerald-400'
      : displayValue > 33
        ? 'from-yellow-400 to-orange-400'
        : 'from-red-400 to-rose-400';

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between items-center text-sm font-medium text-gray-600">
        <span>
          {emoji} {label}
        </span>
        <span className="font-bold text-gray-800">{Math.round(value)}%</span>
      </div>
      <div className="h-3 rounded-full bg-gray-100 overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${barColor}`}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

export default function StatsCard({ mood, happiness, hunger }: StatsCardProps) {
  const moodConfig = getMoodConfig(mood);

  return (
    <div className="glass-card p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-gray-700">Oreo&apos;s Vitals</h2>
        <motion.span
          className={`px-3 py-1 rounded-full text-sm font-semibold bg-white/60 ${moodConfig.color} shadow-sm border border-white/40`}
          whileHover={{ scale: 1.05 }}
        >
          {moodConfig.emoji} {moodConfig.label}
        </motion.span>
      </div>

      <p className="text-sm text-gray-500 italic">{moodConfig.description}</p>

      <div className="flex flex-col gap-3">
        <StatBar label="Happiness" value={happiness} color="green" emoji="💛" />
        <StatBar label="Fullness" value={100 - hunger} color="orange" emoji="🥕" invert />
      </div>

      {hunger > 70 && (
        <motion.div
          className="mt-1 text-xs text-center text-red-500 font-medium bg-red-50 rounded-xl py-1.5 px-3"
          animate={{ opacity: [1, 0.6, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          🚨 Oreo is very hungry! Feed me please!
        </motion.div>
      )}
      {happiness < 30 && (
        <motion.div
          className="mt-1 text-xs text-center text-purple-500 font-medium bg-purple-50 rounded-xl py-1.5 px-3"
          animate={{ opacity: [1, 0.6, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          🥺 Oreo needs some love...
        </motion.div>
      )}
    </div>
  );
}
