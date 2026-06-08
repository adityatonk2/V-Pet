'use client';

import { motion, AnimatePresence } from 'framer-motion';
import type { CuteEvent } from '@/types';

interface EventToastProps {
  event: CuteEvent | null;
  onDismiss: () => void;
}

export default function EventToast({ event, onDismiss }: EventToastProps) {
  return (
    <AnimatePresence>
      {event && (
        <motion.div
          className="fixed top-6 left-1/2 -translate-x-1/2 z-40 max-w-xs w-full px-4"
          initial={{ y: -80, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -80, opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        >
          <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/60 px-5 py-4 flex items-center gap-3">
            <motion.span
              className="text-2xl shrink-0"
              animate={{ rotate: [-10, 10, -10], scale: [1, 1.15, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              {event.emoji}
            </motion.span>
            <p className="text-sm font-medium text-gray-700 flex-1">{event.message}</p>
            <button
              onClick={onDismiss}
              className="text-gray-300 hover:text-gray-500 transition-colors text-lg leading-none shrink-0"
            >
              ×
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
