'use client';

import { motion, type TargetAndTransition } from 'framer-motion';
import type { FloatingBadgeData } from '@/types';

interface ActionsCardProps {
  onFeed: () => void;
  onPet: () => void;
  onPlay: () => void;
  onGroom: () => void;
  onTreat: () => void;
  badges: FloatingBadgeData[];
  isFeeding: boolean;
  isPetting: boolean;
  isPlaying: boolean;
  isGrooming: boolean;
  treatCooldownSec: number;
}

const BADGE_COLORS: Record<FloatingBadgeData['type'], string> = {
  happiness: 'bg-pink-100 text-pink-600 border-pink-200',
  hunger:    'bg-orange-100 text-orange-600 border-orange-200',
  love:      'bg-rose-100 text-rose-600 border-rose-200',
  event:     'bg-purple-100 text-purple-600 border-purple-200',
};

function formatCooldown(sec: number): string {
  if (sec <= 0) return '';
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

interface PillButtonProps {
  onClick: () => void;
  disabled?: boolean;
  emoji: string;
  label: string;
  sublabel?: string;
  animateEmoji?: boolean;
  emojiAnim?: TargetAndTransition;
  colorClass: string;
}

function PillButton({ onClick, disabled, emoji, label, sublabel, animateEmoji, emojiAnim, colorClass }: PillButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.06, y: -2 }}
      whileTap={disabled ? {} : { scale: 0.90 }}
      className={`flex flex-col items-center justify-center gap-0.5 py-2.5 px-1 rounded-2xl
        font-semibold text-[11px] flex-1
        border shadow-sm
        disabled:opacity-50 disabled:cursor-not-allowed
        transition-shadow duration-200 ${colorClass}`}
    >
      <motion.span
        className="text-[20px] leading-none"
        animate={animateEmoji && emojiAnim ? emojiAnim : {}}
        transition={{ duration: 0.55 }}
      >
        {emoji}
      </motion.span>
      <span>{label}</span>
      {sublabel && <span className="text-[9px] opacity-60 font-normal">{sublabel}</span>}
    </motion.button>
  );
}

export default function ActionsCard({
  onFeed, onPet, onPlay, onGroom, onTreat,
  badges, isFeeding, isPetting, isPlaying, isGrooming, treatCooldownSec,
}: ActionsCardProps) {
  const treatOnCooldown = treatCooldownSec > 0;

  return (
    <div className="relative">
      <div className="flex gap-2">
        <PillButton
          onClick={onFeed}
          disabled={isFeeding}
          emoji="🥕"
          label="Feed"
          animateEmoji={isFeeding}
          emojiAnim={{ rotate: [0, 20, -20, 0], scale: [1, 1.35, 1] }}
          colorClass="text-orange-700 bg-gradient-to-b from-amber-50 to-orange-100 border-orange-200/70 hover:shadow-orange-100/80"
        />
        <PillButton
          onClick={onPlay}
          disabled={isPlaying}
          emoji="🎮"
          label="Play"
          animateEmoji={isPlaying}
          emojiAnim={{ rotate: [0, -15, 15, -15, 0], scale: [1, 1.3, 1] }}
          colorClass="text-indigo-700 bg-gradient-to-b from-indigo-50 to-indigo-100 border-indigo-200/70 hover:shadow-indigo-100/80"
        />
        <PillButton
          onClick={onPet}
          disabled={isPetting}
          emoji="❤️"
          label="Pet"
          animateEmoji={isPetting}
          emojiAnim={{ scale: [1, 1.4, 1], rotate: [0, -18, 18, 0] }}
          colorClass="text-rose-700 bg-gradient-to-b from-pink-50 to-rose-100 border-rose-200/70 hover:shadow-rose-100/80"
        />
        <PillButton
          onClick={onGroom}
          disabled={isGrooming}
          emoji="✨"
          label="Groom"
          animateEmoji={isGrooming}
          emojiAnim={{ scale: [1, 1.5, 0.9, 1.2, 1], rotate: [0, 20, -10, 0] }}
          colorClass="text-violet-700 bg-gradient-to-b from-violet-50 to-violet-100 border-violet-200/70 hover:shadow-violet-100/80"
        />
        <PillButton
          onClick={onTreat}
          disabled={treatOnCooldown}
          emoji="🍓"
          label="Treat"
          sublabel={treatOnCooldown ? formatCooldown(treatCooldownSec) : undefined}
          animateEmoji={false}
          colorClass="text-red-700 bg-gradient-to-b from-red-50 to-rose-100 border-red-200/70 hover:shadow-red-100/80"
        />
      </div>

      {/* Floating badges */}
      <div className="absolute inset-0 pointer-events-none overflow-visible z-50">
        {badges.map((badge) => (
          <motion.div
            key={badge.id}
            className={`absolute px-3 py-1.5 rounded-full text-xs font-bold border shadow-sm ${BADGE_COLORS[badge.type]}`}
            style={{ left: `${badge.x}%`, top: `${badge.y}%` }}
            initial={{ opacity: 0, y: 0, scale: 0.8 }}
            animate={{ opacity: [0, 1, 1, 0], y: -64, scale: [0.8, 1.1, 1, 0.9] }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
          >
            {badge.message}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
