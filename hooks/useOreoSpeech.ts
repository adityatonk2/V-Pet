'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import type { Mood, Memory } from '@/types';
import { buildSystemPrompt, buildTriggerInstruction, getFallbackLine, type SpeechContext } from '@/lib/oreoSpeech';

export interface SpeechBubble {
  text: string;
  id: string;
  loading?: boolean;
}

// Tried in order — first success wins, silent fallback if all fail
const FREE_MODELS = [
  'google/gemma-4-31b-it:free',
  'google/gemma-4-26b-a4b-it:free',
  'nvidia/nemotron-3-super-120b-a12b:free',
  'qwen/qwen3-next-80b-a3b-instruct:free',
];

async function tryModel(
  model: string,
  systemPrompt: string,
  userMessage: string,
  orKey: string,
): Promise<string> {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${orKey}`,
      'HTTP-Referer': 'https://oreo-hamster.app',
      'X-Title': 'Oreo',
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user',   content: userMessage },
      ],
      max_tokens: 80,
      temperature: 0.95,
    }),
  });
  if (!res.ok) throw new Error(`${res.status}`);
  const data = await res.json();
  const text = (data.choices?.[0]?.message?.content ?? '').trim();
  if (!text) throw new Error('empty');
  return text;
}

async function fetchAILine(
  systemPrompt: string,
  userMessage: string,
  orKey: string,
): Promise<string> {
  for (const model of FREE_MODELS) {
    try {
      return await tryModel(model, systemPrompt, userMessage, orKey);
    } catch {
      // try next model silently
    }
  }
  throw new Error('all models failed');
}

interface Options {
  mood: Mood;
  happiness: number;
  hunger: number;
  energy: number;
  lastInteraction: string;
  memories: Memory[];
}

export function useOreoSpeech({ mood, happiness, hunger, energy, lastInteraction, memories }: Options) {
  const [bubble, setBubble] = useState<SpeechBubble | null>(null);
  const dismissTimer = useRef<ReturnType<typeof setTimeout>>(null);
  const idleTimer = useRef<ReturnType<typeof setTimeout>>(null);
  const isSpeaking = useRef(false);
  const xaiKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY;

  const ctx = useCallback(
    (trigger: SpeechContext['trigger']): SpeechContext => {
      const hoursSinceInteraction = lastInteraction
        ? (Date.now() - new Date(lastInteraction).getTime()) / (1000 * 60 * 60)
        : 0;
      return { mood, happiness, hunger, energy, hoursSinceInteraction, memories, trigger };
    },
    [mood, happiness, hunger, energy, lastInteraction, memories],
  );

  const dismiss = useCallback(() => {
    if (dismissTimer.current) clearTimeout(dismissTimer.current);
    setBubble(null);
    isSpeaking.current = false;
  }, []);

  const speakAI = useCallback(
    async (trigger: SpeechContext['trigger'], userText?: string) => {
      if (isSpeaking.current) return;
      if (dismissTimer.current) clearTimeout(dismissTimer.current);

      isSpeaking.current = true;
      const id = `${Date.now()}`;
      setBubble({ text: '', id, loading: true });

      try {
        let text: string;
        const speechCtx = ctx(trigger);

        if (xaiKey && trigger !== 'idle') {
          const system = buildSystemPrompt(speechCtx);
          const user   = buildTriggerInstruction(trigger, userText);
          text = await fetchAILine(system, user, xaiKey);
        } else {
          await new Promise(r => setTimeout(r, 350));
          text = getFallbackLine(ctx(trigger));
        }

        setBubble({ text, id });
        dismissTimer.current = setTimeout(dismiss, 7000);
      } catch {
        const text = getFallbackLine(ctx(trigger));
        setBubble({ text, id });
        dismissTimer.current = setTimeout(dismiss, 5000);
      }
    },
    [xaiKey, ctx, dismiss],
  );

  const onTap   = useCallback(() => speakAI('tap'),   [speakAI]);
  const onFeed  = useCallback(() => speakAI('feed'),  [speakAI]);
  const onPet   = useCallback(() => speakAI('pet'),   [speakAI]);
  const onPlay  = useCallback(() => speakAI('play'),  [speakAI]);
  const onGroom = useCallback(() => speakAI('groom'), [speakAI]);
  const onTreat = useCallback(() => speakAI('treat'), [speakAI]);
  const onWake  = useCallback(() => speakAI('wake'),  [speakAI]);
  const onText  = useCallback((msg: string) => speakAI('text', msg), [speakAI]);

  // Idle chatter every 30–50s
  useEffect(() => {
    function schedule() {
      idleTimer.current = setTimeout(() => {
        if (!isSpeaking.current) {
          const text = getFallbackLine({ mood, happiness, hunger, energy, hoursSinceInteraction: 0, memories, trigger: 'idle' });
          const id = `idle-${Date.now()}`;
          setBubble({ text, id });
          isSpeaking.current = true;
          dismissTimer.current = setTimeout(dismiss, 4500);
        }
        schedule();
      }, 30000 + Math.random() * 20000);
    }
    schedule();
    return () => { if (idleTimer.current) clearTimeout(idleTimer.current); };
  }, [mood, happiness, hunger, energy, memories, dismiss]);

  return { bubble, onTap, onFeed, onPet, onPlay, onGroom, onTreat, onWake, onText, dismissBubble: dismiss };
}
