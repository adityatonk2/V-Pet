'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface TalkInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
}

// Borderless — renders inside the primary Oreo card, separated by a subtle divider
export default function TalkInput({ onSend, disabled }: TalkInputProps) {
  const [value, setValue] = useState('');

  const handleSend = () => {
    if (!value.trim() || disabled) return;
    onSend(value.trim());
    setValue('');
  };

  return (
    <div className="flex gap-2.5 items-center border-t border-black/[0.06] pt-3.5">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        placeholder="Say something to Oreo..."
        disabled={disabled}
        className="flex-1 min-w-0 bg-transparent text-sm text-gray-600 placeholder-gray-400 outline-none disabled:opacity-50"
      />
      <motion.button
        onClick={handleSend}
        disabled={!value.trim() || disabled}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.88 }}
        className="shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-rose-400 to-pink-400 text-white flex items-center justify-center shadow-sm shadow-rose-200 disabled:opacity-35 disabled:cursor-not-allowed transition-opacity"
      >
        {/* Send arrow */}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      </motion.button>
    </div>
  );
}
