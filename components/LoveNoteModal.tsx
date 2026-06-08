'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface LoveNoteModalProps {
  note: string | null;
  onDismiss: () => void;
}

export default function LoveNoteModal({ note, onDismiss }: LoveNoteModalProps) {
  return (
    <AnimatePresence>
      {note && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onDismiss}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-6 pointer-events-none"
          >
            <motion.div
              className="pointer-events-auto relative max-w-sm w-full"
              initial={{ scale: 0.7, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 18, stiffness: 260 }}
            >
              {/* Floating hearts */}
              {['❤️', '💕', '🌸', '✨', '💝'].map((emoji, i) => (
                <motion.span
                  key={i}
                  className="absolute text-xl pointer-events-none select-none"
                  style={{
                    left: `${10 + i * 18}%`,
                    top: '-10%',
                  }}
                  animate={{
                    y: [-10, -50, -10],
                    opacity: [0, 1, 0],
                    rotate: [-10, 10, -10],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: i * 0.4,
                    ease: 'easeInOut',
                  }}
                >
                  {emoji}
                </motion.span>
              ))}

              <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/60 overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-rose-100 to-pink-100 px-6 pt-6 pb-4 text-center">
                  <motion.div
                    className="text-5xl mb-2"
                    animate={{ rotate: [-5, 5, -5], scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    💌
                  </motion.div>
                  <p className="text-xs uppercase tracking-widest text-rose-400 font-bold">
                    A secret note from Oreo
                  </p>
                </div>

                {/* Note content */}
                <div className="px-7 py-6 text-center">
                  <motion.p
                    className="text-gray-700 text-lg font-medium leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {note}
                  </motion.p>
                </div>

                {/* Footer */}
                <div className="px-6 pb-6 flex flex-col items-center gap-3">
                  <p className="text-xs text-gray-400 italic">— with love, Oreo 🐹</p>
                  <motion.button
                    onClick={onDismiss}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="w-full py-3 rounded-2xl bg-gradient-to-r from-rose-400 to-pink-400 text-white font-semibold shadow-md shadow-rose-200 hover:shadow-lg transition-shadow"
                  >
                    Keep this close to heart ❤️
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
