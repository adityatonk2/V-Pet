'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ChatMessage, Memory } from '@/types';
import { useChat } from '@/hooks/useChat';
import { formatDate } from '@/lib/utils';

interface ChatCardProps {
  chatHistory: ChatMessage[];
  memories: Memory[];
  onMessage: (role: 'user' | 'oreo', content: string) => void;
}

export default function ChatCard({ chatHistory, memories, onMessage }: ChatCardProps) {
  const [input, setInput] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { sendMessage, isLoading, error } = useChat({ memories, onMessage });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const text = input;
    setInput('');
    await sendMessage(text, chatHistory);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="glass-card p-5 flex flex-col gap-3">
      <button
        onClick={() => setIsExpanded((p) => !p)}
        className="flex items-center justify-between w-full text-left"
      >
        <h2 className="text-base font-bold text-gray-700">💬 Talk to Oreo</h2>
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
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            {/* Messages */}
            <div
              ref={scrollRef}
              className="h-64 overflow-y-auto flex flex-col gap-2 pr-1 mb-3 custom-scroll"
            >
              {chatHistory.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full gap-2 text-gray-400">
                  <span className="text-3xl">🐹</span>
                  <p className="text-sm text-center">
                    Say hello to Oreo!<br />
                    <span className="text-xs">Oreo is eager to talk to you ✨</span>
                  </p>
                </div>
              )}
              {chatHistory.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'oreo' && (
                    <span className="mr-1.5 mt-0.5 text-base self-end">🐹</span>
                  )}
                  <div
                    className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed
                      ${msg.role === 'user'
                        ? 'bg-gradient-to-br from-rose-400 to-pink-400 text-white rounded-br-md shadow-sm'
                        : 'bg-white/70 text-gray-700 rounded-bl-md shadow-sm border border-white/60'
                      }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-end gap-1.5"
                >
                  <span className="text-base">🐹</span>
                  <div className="bg-white/70 rounded-2xl rounded-bl-md px-4 py-3 border border-white/60 shadow-sm">
                    <motion.div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="w-2 h-2 rounded-full bg-pink-400"
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                        />
                      ))}
                    </motion.div>
                  </div>
                </motion.div>
              )}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-2xl px-3.5 py-3"
                >
                  <span className="text-lg shrink-0">😢</span>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-xs font-semibold text-red-500">Oreo couldn&apos;t respond</p>
                    <p className="text-xs text-red-400">{error}</p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Say something to Oreo... 🐹"
                className="flex-1 bg-white/60 border border-white/60 rounded-xl px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-300/60 focus:bg-white/80 transition-all"
              />
              <motion.button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2.5 bg-gradient-to-br from-rose-400 to-pink-500 text-white rounded-xl font-medium text-sm shadow-md shadow-rose-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:shadow-lg"
              >
                Send
              </motion.button>
            </div>

            <p className="text-xs text-center text-gray-400 mt-2">
              Powered by Grok 4.3 via OpenRouter ✨
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {!isExpanded && chatHistory.length > 0 && (
        <p className="text-xs text-gray-400 truncate">
          Oreo: {chatHistory.filter((m) => m.role === 'oreo').at(-1)?.content ?? '...'}
        </p>
      )}
    </div>
  );
}
