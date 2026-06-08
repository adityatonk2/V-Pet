'use client';

import { motion } from 'framer-motion';

interface StreakCardProps {
  consecutiveDays: number;
  totalVisits: number;
}

function getStreakMessage(days: number): string {
  if (days === 1) return "Oreo is so happy you're here! 🌸";
  if (days === 2) return 'Two days in a row! Oreo is doing a happy dance! 💃';
  if (days === 3) return 'Three days! You&apos;re Oreo&apos;s favorite visitor! 🌟';
  if (days < 7) return `${days} days in a row! Oreo adores your dedication! ✨`;
  if (days < 14) return `${days} days! Oreo thinks you might actually be perfect! 🥰`;
  if (days < 30) return `${days} days! Oreo has officially adopted you as family! 🏠`;
  return `${days} days!! You and Oreo are soulmates at this point! 💖`;
}

export default function StreakCard({ consecutiveDays, totalVisits }: StreakCardProps) {
  const isHot = consecutiveDays >= 3;

  return (
    <div className="glass-card p-5 flex flex-col gap-3">
      <h2 className="text-base font-bold text-gray-700">🔥 Visit Streak</h2>

      <div className="flex items-center gap-4">
        <motion.div
          className={`flex flex-col items-center justify-center rounded-2xl p-4 min-w-[80px]
            ${isHot
              ? 'bg-gradient-to-br from-orange-100 to-red-100 border-2 border-orange-200'
              : 'bg-gradient-to-br from-pink-50 to-rose-100 border-2 border-pink-200'
            }`}
          animate={isHot ? { scale: [1, 1.03, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.span
            className="text-3xl"
            animate={isHot ? { rotate: [-5, 5, -5] } : {}}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {isHot ? '🔥' : '⭐'}
          </motion.span>
          <span className="text-2xl font-extrabold text-gray-800 mt-1">{consecutiveDays}</span>
          <span className="text-xs text-gray-500 font-medium">
            {consecutiveDays === 1 ? 'day' : 'days'}
          </span>
        </motion.div>

        <div className="flex flex-col gap-1 flex-1">
          <p className="text-sm text-gray-600 font-medium leading-snug">
            {getStreakMessage(consecutiveDays).replace(/&apos;/g, "'")}
          </p>
          <p className="text-xs text-gray-400">
            {totalVisits} total visit{totalVisits !== 1 ? 's' : ''} 🐹
          </p>
        </div>
      </div>

      {/* Streak dots */}
      <div className="flex gap-1.5 flex-wrap mt-1">
        {Array.from({ length: Math.min(consecutiveDays, 30) }).map((_, i) => (
          <motion.div
            key={i}
            className={`w-3 h-3 rounded-full ${i < consecutiveDays
              ? 'bg-gradient-to-br from-orange-400 to-rose-400'
              : 'bg-gray-100'
              }`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.04, duration: 0.25 }}
          />
        ))}
        {consecutiveDays > 30 && (
          <span className="text-xs text-gray-400 self-center">+{consecutiveDays - 30} more</span>
        )}
      </div>
    </div>
  );
}
