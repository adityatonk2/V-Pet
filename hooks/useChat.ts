'use client';

import { useState, useCallback } from 'react';
import type { ChatMessage, Memory } from '@/types';
import { askOreo } from '@/lib/aiService';
import { generateId } from '@/lib/utils';

interface UseChatOptions {
  memories: Memory[];
  onMessage: (role: 'user' | 'oreo', content: string) => void;
}

export function useChat({ memories, onMessage }: UseChatOptions) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (text: string, history: ChatMessage[]) => {
      if (!text.trim() || isLoading) return;

      setError(null);
      onMessage('user', text.trim());
      setIsLoading(true);

      try {
        const openRouterKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY;
        const grokKey = process.env.NEXT_PUBLIC_GROK_API_KEY;
        const response = await askOreo(text.trim(), history, memories, openRouterKey, grokKey);
        onMessage('oreo', response);
      } catch {
        setError('Oreo is being shy right now... try again! 🐹');
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, memories, onMessage],
  );

  return { sendMessage, isLoading, error };
}
