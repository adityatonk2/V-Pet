'use client';

import { motion, AnimatePresence } from 'framer-motion';
import type { SpeechBubble as SpeechBubbleType } from '@/hooks/useOreoSpeech';

interface SpeechBubbleProps {
  bubble: SpeechBubbleType | null;
  onDismiss: () => void;
  dismissDuration?: number; // ms, should match useOreoSpeech dismiss timer
}

export default function SpeechBubble({
  bubble,
  onDismiss,
  dismissDuration = 7000,
}: SpeechBubbleProps) {
  return (
    <AnimatePresence mode="wait">
      {bubble && (
        <motion.div
          key={bubble.id}
          className="relative cursor-pointer select-none"
          initial={{ opacity: 0, y: 10, scale: 0.93 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.96 }}
          transition={{ type: 'spring', damping: 22, stiffness: 330 }}
          onClick={onDismiss}
        >
          {/* Bubble body */}
          <div className="relative bg-white/95 backdrop-blur-sm border border-white/80 rounded-2xl rounded-bl-sm px-4 py-3.5 shadow-md shadow-pink-100/50 min-h-[48px] flex items-center overflow-hidden">
            {bubble.loading ? (
              /* Waveform bars — distinct from the ThinkingBubble in SVG */
              <div className="flex items-end gap-[5px] h-[22px] py-0.5">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-[5px] rounded-full bg-pink-200"
                    animate={{ height: ['5px', '18px', '5px'] }}
                    transition={{
                      duration: 0.65,
                      repeat: Infinity,
                      delay: i * 0.14,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>
            ) : (
              <>
                <p className="text-[15px] leading-relaxed text-gray-700 font-medium">
                  {bubble.text}
                </p>

                {/* Auto-dismiss progress line — depletes over the dismiss duration */}
                <motion.div
                  className="absolute bottom-0 left-0 h-[2px] rounded-full"
                  style={{
                    background: 'linear-gradient(to right, rgba(251,113,133,0.5), rgba(244,114,182,0.3))',
                  }}
                  initial={{ width: '100%' }}
                  animate={{ width: '0%' }}
                  transition={{ duration: dismissDuration / 1000, ease: 'linear' }}
                />
              </>
            )}
          </div>

          {/* Tail pointing down toward hamster */}
          <div
            className="absolute -bottom-[9px] left-7 w-[14px] h-[10px]"
            style={{
              background: 'rgba(255,255,255,0.95)',
              clipPath: 'polygon(0 0, 100% 0, 0 100%)',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
