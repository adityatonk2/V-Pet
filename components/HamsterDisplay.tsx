'use client';

import OreoAvatar from './OreoAvatar';
import type { Mood } from '@/types';

interface HamsterDisplayProps {
  mood: Mood;
  isPetting: boolean;
  isFeeding: boolean;
  isPlaying?: boolean;
  isGrooming?: boolean;
  onTap: () => void;
  isTapLoading?: boolean;
}

export default function HamsterDisplay(props: HamsterDisplayProps) {
  return (
    <OreoAvatar
      mood={props.mood}
      isPetting={props.isPetting}
      isFeeding={props.isFeeding}
      isPlaying={props.isPlaying}
      isGrooming={props.isGrooming}
      onClick={props.onTap}
      isLoading={props.isTapLoading}
    />
  );
}
