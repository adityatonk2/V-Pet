'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Memory } from '@/types';
import { formatDate } from '@/lib/utils';

interface MemoriesCardProps {
  memories: Memory[];
  onAdd: (key: string, value: string) => void;
  onRemove: (id: string) => void;
}

const MEMORY_SUGGESTIONS = [
  'Favorite food',
  'Favorite movie',
  'Dream vacation',
  'Favorite color',
  'Birthday',
  'Favorite song',
  'Pet peeve',
  'Biggest dream',
  'Inside joke',
  'Favorite season',
];

export default function MemoriesCard({ memories, onAdd, onRemove }: MemoriesCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [key, setKey] = useState('');
  const [value, setValue] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleAdd = () => {
    if (!key.trim() || !value.trim()) return;
    onAdd(key.trim(), value.trim());
    setKey('');
    setValue('');
    setShowForm(false);
  };

  const handleSuggestion = (s: string) => setKey(s);

  return (
    <div className="glass-card p-5 flex flex-col gap-3">
      <button
        onClick={() => setIsExpanded((p) => !p)}
        className="flex items-center justify-between w-full text-left"
      >
        <h2 className="text-base font-bold text-gray-700">
          🧠 Oreo&apos;s Memory
          {memories.length > 0 && (
            <span className="ml-2 text-xs bg-pink-100 text-pink-500 px-2 py-0.5 rounded-full font-semibold">
              {memories.length}
            </span>
          )}
        </h2>
        <motion.span
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-gray-400 text-sm"
        >
          ▼
        </motion.span>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-3">
              {/* Memories list */}
              {memories.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-3">
                  Oreo has no memories yet. Tell me something! 🐹
                </p>
              ) : (
                <div className="flex flex-col gap-2 max-h-48 overflow-y-auto pr-1 custom-scroll">
                  {memories.map((mem) => (
                    <motion.div
                      key={mem.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="flex items-start justify-between gap-2 bg-white/50 rounded-xl px-3 py-2.5 border border-white/60"
                    >
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="text-xs font-semibold text-pink-500 uppercase tracking-wide">
                          {mem.key}
                        </span>
                        <span className="text-sm text-gray-700 break-words">{mem.value}</span>
                        <span className="text-xs text-gray-400">{formatDate(mem.createdAt)}</span>
                      </div>
                      <button
                        onClick={() => onRemove(mem.id)}
                        className="text-gray-300 hover:text-red-400 transition-colors text-lg leading-none shrink-0 mt-0.5"
                      >
                        ×
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Add memory */}
              {!showForm ? (
                <motion.button
                  onClick={() => setShowForm(true)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-2.5 rounded-xl border-2 border-dashed border-pink-200 text-pink-400 text-sm font-medium hover:border-pink-300 hover:bg-pink-50/50 transition-all"
                >
                  + Teach Oreo something new
                </motion.button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-2"
                >
                  <div className="flex flex-wrap gap-1.5 mb-1">
                    {MEMORY_SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => handleSuggestion(s)}
                        className="text-xs px-2.5 py-1 rounded-full bg-pink-50 text-pink-400 border border-pink-200 hover:bg-pink-100 transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <input
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    placeholder='What to remember (e.g. "Favorite food")'
                    className="input-field text-sm"
                  />
                  <input
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder='The memory (e.g. "Mango ice cream")'
                    className="input-field text-sm"
                    onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleAdd}
                      className="flex-1 py-2 rounded-xl bg-gradient-to-br from-rose-400 to-pink-400 text-white text-sm font-medium shadow-sm"
                    >
                      Save Memory 🐹
                    </button>
                    <button
                      onClick={() => { setShowForm(false); setKey(''); setValue(''); }}
                      className="px-4 py-2 rounded-xl bg-gray-100 text-gray-500 text-sm font-medium hover:bg-gray-200 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isExpanded && memories.length > 0 && (
        <p className="text-xs text-gray-400">
          Oreo remembers {memories.length} thing{memories.length !== 1 ? 's' : ''} about you 🧡
        </p>
      )}
    </div>
  );
}
