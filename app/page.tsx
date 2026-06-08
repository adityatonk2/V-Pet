'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useOreo } from '@/hooks/useOreo';
import { useEvent } from '@/hooks/useEvent';
import { useOreoSpeech } from '@/hooks/useOreoSpeech';
import { getMoodConfig } from '@/lib/moods';
import Header from '@/components/Header';
import HamsterDisplay from '@/components/HamsterDisplay';
import SpeechBubble from '@/components/SpeechBubble';
import ActionsCard from '@/components/ActionsCard';
import TalkInput from '@/components/TalkInput';
import StreakCard from '@/components/StreakCard';
import MemoriesCard from '@/components/MemoriesCard';
import LoveNoteModal from '@/components/LoveNoteModal';
import EventToast from '@/components/EventToast';
import type { Mood } from '@/types';

// Primary card background shifts subtly with Oreo's mood
const MOOD_CARD_BG: Record<Mood, string> = {
  happy:    'rgba(255, 252, 240, 0.82)',
  sleepy:   'rgba(238, 240, 255, 0.82)',
  playful:  'rgba(255, 240, 252, 0.82)',
  excited:  'rgba(255, 248, 232, 0.82)',
  hungry:   'rgba(255, 246, 220, 0.82)',
  dramatic: 'rgba(246, 240, 255, 0.82)',
};

// Compact stat bar — replaces the full StatsCard inside the scene
function MiniStat({
  emoji, value, alert,
}: {
  emoji: string; value: number; alert?: boolean;
}) {
  const barColor =
    value > 60 ? '#34d399' :
    value > 30 ? '#fbbf24' :
    '#f87171';

  return (
    <div className="flex items-center gap-1.5">
      <motion.span
        className="text-sm leading-none"
        animate={alert ? { scale: [1, 1.25, 1] } : {}}
        transition={{ duration: 0.85, repeat: Infinity }}
      >
        {emoji}
      </motion.span>
      <div className="w-14 h-[5px] rounded-full bg-black/[0.07] overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: barColor }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

// Ambient particles
const PARTICLES = [
  { left: '8%',  top: '12%', size: 8,  color: '#fbcfe8', duration: 7,    delay: 0   },
  { left: '86%', top: '9%',  size: 6,  color: '#ddd6fe', duration: 9,    delay: 1.5 },
  { left: '76%', top: '58%', size: 10, color: '#fce7f3', duration: 11,   delay: 0.8 },
  { left: '4%',  top: '72%', size: 7,  color: '#fbcfe8', duration: 8,    delay: 2   },
  { left: '50%', top: '4%',  size: 5,  color: '#e9d5ff', duration: 10,   delay: 0.3 },
  { left: '91%', top: '82%', size: 9,  color: '#fce7f3', duration: 7.5,  delay: 1   },
  { left: '22%', top: '91%', size: 6,  color: '#fbcfe8', duration: 12,   delay: 2.5 },
  { left: '64%', top: '34%', size: 5,  color: '#ddd6fe', duration: 9.5,  delay: 0.5 },
];

function cardAnim(i: number) {
  return {
    initial:    { opacity: 0, y: 20 },
    animate:    { opacity: 1, y: 0  },
    transition: { delay: i * 0.12, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as [number,number,number,number] },
  };
}

const DISMISS_MS = 7000;

export default function Home() {
  const {
    state, badges, loveNote, isPetting, isFeeding, isPlaying, isGrooming, treatCooldownSec,
    feed, pet, play, groom, treat, addMemory, removeMemory, dismissLoveNote,
  } = useOreo();

  const { activeEvent, dismissEvent } = useEvent();

  const speech = useOreoSpeech({
    mood:            state?.mood            ?? 'happy',
    happiness:       state?.happiness       ?? 100,
    hunger:          state?.hunger          ?? 50,
    energy:          state?.energy          ?? 80,
    lastInteraction: state?.lastInteraction ?? new Date().toISOString(),
    memories:        state?.memories        ?? [],
  });

  // Wake greeting on first load
  useEffect(() => {
    if (state) {
      const t = setTimeout(() => speech.onWake(), 1200);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [!!state]);

  const handleFeed  = () => { feed();  speech.onFeed();  };
  const handlePet   = () => { pet();   speech.onPet();   };
  const handlePlay  = () => { play();  speech.onPlay();  };
  const handleGroom = () => { groom(); speech.onGroom(); };
  const handleTreat = () => { treat(); speech.onTreat(); };

  // Loading spinner
  if (!state) {
    return (
      <div className="min-h-dvh flex items-center justify-center page-bg">
        <motion.div
          className="text-5xl"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        >
          🐹
        </motion.div>
      </div>
    );
  }

  const moodConfig  = getMoodConfig(state.mood);
  const isHungry    = state.hunger    > 70;
  const isUnhappy   = state.happiness < 30;
  const fullness    = 100 - state.hunger;

  return (
    <div className="min-h-dvh relative overflow-x-hidden page-bg">
      {/* Ambient particles */}
      {PARTICLES.map((p, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: p.left, top: p.top,
            width: p.size, height: p.size,
            background: p.color,
            '--duration': `${p.duration}s`,
            '--delay':    `${p.delay}s`,
          } as React.CSSProperties}
        />
      ))}

      <EventToast  event={activeEvent} onDismiss={dismissEvent}    />
      <LoveNoteModal note={loveNote}   onDismiss={dismissLoveNote} />

      <div className="relative z-10 max-w-md mx-auto px-4 pb-12">
        <Header />

        <div className="flex flex-col gap-4 mt-1">

          {/* ── PRIMARY OREO SCENE ───────────────────────────────── */}
          <motion.div
            {...cardAnim(0)}
            className="glass-card"
            style={{
              background:  MOOD_CARD_BG[state.mood],
              transition: 'background 1.4s ease',
            }}
          >
            {/* ── Top strip: mood + mini stats ── */}
            <div className="flex items-center justify-between px-5 pt-4 pb-0">
              <div className="flex items-center gap-2">
                <span className="text-base leading-none">{moodConfig.emoji}</span>
                <span className="text-sm font-semibold text-gray-500">{moodConfig.label}</span>
                {(isHungry || isUnhappy) && (
                  <motion.span
                    className="text-[11px] text-rose-400 font-semibold"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.1, repeat: Infinity }}
                  >
                    {isHungry ? '· hungry' : '· needs love'}
                  </motion.span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <MiniStat emoji="💛" value={state.happiness} alert={isUnhappy} />
                <MiniStat emoji="🥕" value={fullness}        alert={isHungry}  />
              </div>
            </div>

            {/* ── Speech bubble ── */}
            <div className="px-4 pt-3">
              <SpeechBubble
                bubble={speech.bubble}
                onDismiss={speech.dismissBubble}
                dismissDuration={DISMISS_MS}
              />
            </div>

            {/* ── Oreo ── */}
            <div className="flex justify-center pt-1">
              <HamsterDisplay
                mood={state.mood}
                isPetting={isPetting}
                isFeeding={isFeeding}
                isPlaying={isPlaying}
                isGrooming={isGrooming}
                onTap={speech.onTap}
                isTapLoading={speech.bubble?.loading}
              />
            </div>

            {/* ── Feed / Pet buttons — right here with Oreo ── */}
            <div className="px-5 pt-0 pb-1">
              <ActionsCard
                onFeed={handleFeed}
                onPet={handlePet}
                onPlay={handlePlay}
                onGroom={handleGroom}
                onTreat={handleTreat}
                badges={badges}
                isFeeding={isFeeding}
                isPetting={isPetting}
                isPlaying={isPlaying}
                isGrooming={isGrooming}
                treatCooldownSec={treatCooldownSec}
              />
            </div>

            {/* ── Talk input — seamless, inside the scene ── */}
            <div className="px-5 pb-5">
              <TalkInput
                onSend={speech.onText}
                disabled={!!speech.bubble?.loading}
              />
            </div>
          </motion.div>

          {/* ── SECONDARY CARDS (below fold) ── */}
          <motion.div {...cardAnim(1)}>
            <StreakCard
              consecutiveDays={state.consecutiveDays}
              totalVisits={state.totalVisits}
            />
          </motion.div>

          <motion.div {...cardAnim(2)}>
            <MemoriesCard
              memories={state.memories}
              onAdd={addMemory}
              onRemove={removeMemory}
            />
          </motion.div>

          <motion.p
            className="text-center text-xs text-gray-400 mt-2 pb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            Made with ❤️ for Vani — Oreo loves you 🐹
          </motion.p>
        </div>
      </div>
    </div>
  );
}
