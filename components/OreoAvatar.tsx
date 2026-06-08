'use client';

import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import type { Mood } from '@/types';

interface OreoAvatarProps {
  mood: Mood;
  isPetting: boolean;
  isFeeding: boolean;
  isPlaying?: boolean;
  isGrooming?: boolean;
  onClick: () => void;
  isLoading?: boolean;
}

const BOUNCE_DURATION: Record<Mood, number> = {
  happy:    1.8,
  sleepy:   4.2,
  playful:  1.1,
  excited:  0.65,
  hungry:   2.6,
  dramatic: 2.2,
};

const MOOD_GLOW: Record<Mood, string> = {
  happy:    'rgba(255,220,80,0.20)',
  sleepy:   'rgba(130,120,200,0.18)',
  playful:  'rgba(255,100,180,0.20)',
  excited:  'rgba(255,140,0,0.22)',
  hungry:   'rgba(255,90,60,0.18)',
  dramatic: 'rgba(160,80,220,0.18)',
};

// ─── Thinking bubble ─────────────────────────────────────────────────────────
// All animations use motion.g wrappers — never animate SVG geometric attrs (r, cx, cy)
function ThinkingBubble() {
  return (
    <g>
      {/* Tiny rising dots — motion.g handles opacity/scale, static circle inside */}
      <motion.g
        style={{ transformOrigin: '128px 50px' }}
        animate={{ opacity: [0.25, 1, 0.25], scale: [0.7, 1.3, 0.7] }}
        transition={{ duration: 1.1, repeat: Infinity, delay: 0 }}
      >
        <circle cx={128} cy={50} r={3} fill="#F9A8D4" />
      </motion.g>
      <motion.g
        style={{ transformOrigin: '141px 34px' }}
        animate={{ opacity: [0.25, 1, 0.25], scale: [0.7, 1.2, 0.7] }}
        transition={{ duration: 1.1, repeat: Infinity, delay: 0.18 }}
      >
        <circle cx={141} cy={34} r={4.5} fill="#D8B4FE" />
      </motion.g>

      {/* Cloud bubble — gently floats */}
      <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}>
        {/* Cloud body */}
        <ellipse cx={174} cy={16} rx={35} ry={23} fill="white" opacity={0.97} />
        <circle  cx={152} cy={21} r={20} fill="white" opacity={0.97} />
        <circle  cx={194} cy={19} r={20} fill="white" opacity={0.97} />
        <circle  cx={172} cy={0}  r={17} fill="white" opacity={0.97} />
        <ellipse cx={174} cy={16} rx={35} ry={23} fill="none" stroke="rgba(210,170,240,0.35)" strokeWidth={1.2} />

        {/* Color-cycling dots — use motion.g with CSS fill, static circle inside */}
        <motion.g animate={{ color: ['#FCA5C0', '#C084FC', '#93C5FD', '#FCA5C0'] }} transition={{ duration: 2.1, repeat: Infinity, ease: 'linear', delay: 0 }}>
          <circle cx={158} cy={16} r={5.5} fill="currentColor" />
        </motion.g>
        <motion.g animate={{ color: ['#C084FC', '#93C5FD', '#FCA5C0', '#C084FC'] }} transition={{ duration: 2.1, repeat: Infinity, ease: 'linear', delay: 0.7 }}>
          <circle cx={174} cy={12} r={5.5} fill="currentColor" />
        </motion.g>
        <motion.g animate={{ color: ['#93C5FD', '#FCA5C0', '#C084FC', '#93C5FD'] }} transition={{ duration: 2.1, repeat: Infinity, ease: 'linear', delay: 1.4 }}>
          <circle cx={190} cy={16} r={5.5} fill="currentColor" />
        </motion.g>
      </motion.g>

      {/* Orbiting ✦ sparkle */}
      <motion.g
        animate={{ x: [40, 0, -40, 0, 40], y: [0, 38, 0, -38, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'linear' }}
      >
        <text x={174} y={11} fontSize={13} fill="#F0ABFC" textAnchor="middle" dominantBaseline="middle">✦</text>
      </motion.g>
    </g>
  );
}

// ─── Eyes ────────────────────────────────────────────────────────────────────
function Eyes({ mood, blink }: { mood: Mood; blink: boolean }) {
  const lx = 88, rx = 132, ey = 106;
  const blinkStyle: React.CSSProperties = {
    transform: `scaleY(${blink ? 0.08 : 1})`,
    transformBox: 'fill-box',
    transformOrigin: 'center',
    transition: 'transform 0.07s',
  };

  if (mood === 'sleepy') {
    return (
      <g>
        <g style={blinkStyle}>
          <ellipse cx={lx} cy={ey + 3} rx={13} ry={8} fill="#1C0800" />
          <ellipse cx={rx} cy={ey + 3} rx={13} ry={8} fill="#1C0800" />
          <ellipse cx={lx - 4} cy={ey}   rx={4.5} ry={2.8} fill="white" opacity={0.75} />
          <ellipse cx={rx - 4} cy={ey}   rx={4.5} ry={2.8} fill="white" opacity={0.75} />
        </g>
        {/* Heavy drooping lids */}
        <rect x={lx - 14} y={ey - 14} width={28} height={13} rx={5} fill="url(#g-head)" opacity={0.88} />
        <rect x={rx - 14} y={ey - 14} width={28} height={13} rx={5} fill="url(#g-head)" opacity={0.88} />
      </g>
    );
  }

  if (mood === 'excited') {
    return (
      <g style={blinkStyle}>
        <circle cx={lx} cy={ey} r={15} fill="#1C0800" />
        <circle cx={rx} cy={ey} r={15} fill="#1C0800" />
        {/* Star pupils */}
        <text x={lx} y={ey + 5} textAnchor="middle" fontSize={14} fill="#FFE878">✦</text>
        <text x={rx} y={ey + 5} textAnchor="middle" fontSize={14} fill="#FFE878">✦</text>
        <circle cx={lx + 6} cy={ey - 8} r={2.5} fill="white" opacity={0.55} />
        <circle cx={rx + 6} cy={ey - 8} r={2.5} fill="white" opacity={0.55} />
      </g>
    );
  }

  if (mood === 'playful') {
    return (
      <g>
        <g style={blinkStyle}>
          <circle cx={lx} cy={ey} r={14} fill="#1C0800" />
          <circle cx={lx - 4} cy={ey - 4} r={4.5} fill="white" />
          <circle cx={lx + 5} cy={ey + 5} r={2}   fill="white" opacity={0.45} />
        </g>
        {/* Wink */}
        <path d={`M ${rx - 13} ${ey + 3} Q ${rx} ${ey - 11} ${rx + 13} ${ey + 3}`}
              stroke="#1C0800" strokeWidth={3.8} fill="none" strokeLinecap="round" />
        <line x1={rx - 3} y1={ey - 6} x2={rx - 7}  y2={ey - 12} stroke="#1C0800" strokeWidth={2} strokeLinecap="round" />
        <line x1={rx + 4} y1={ey - 6} x2={rx + 7}  y2={ey - 12} stroke="#1C0800" strokeWidth={2} strokeLinecap="round" />
      </g>
    );
  }

  if (mood === 'hungry') {
    return (
      <g style={blinkStyle}>
        <circle cx={lx} cy={ey + 2} r={13} fill="#1C0800" />
        <circle cx={rx} cy={ey + 2} r={13} fill="#1C0800" />
        <circle cx={lx - 3} cy={ey - 2} r={4}   fill="white" />
        <circle cx={rx - 3} cy={ey - 2} r={4}   fill="white" />
        <circle cx={lx + 6} cy={ey + 6} r={1.8} fill="white" opacity={0.45} />
        <circle cx={rx + 6} cy={ey + 6} r={1.8} fill="white" opacity={0.45} />
        {/* Worried inward brows */}
        <path d={`M ${lx - 10} ${ey - 18} Q ${lx} ${ey - 23} ${lx + 10} ${ey - 16}`}
              stroke="#C07840" strokeWidth={2.5} fill="none" strokeLinecap="round" />
        <path d={`M ${rx - 10} ${ey - 16} Q ${rx} ${ey - 23} ${rx + 10} ${ey - 18}`}
              stroke="#C07840" strokeWidth={2.5} fill="none" strokeLinecap="round" />
      </g>
    );
  }

  if (mood === 'dramatic') {
    return (
      <>
        <g style={blinkStyle}>
          <circle cx={lx} cy={ey} r={13} fill="#1C0800" />
          <circle cx={rx} cy={ey} r={13} fill="#1C0800" />
          <circle cx={lx - 3} cy={ey - 3} r={4}   fill="white" />
          <circle cx={rx - 3} cy={ey - 3} r={4}   fill="white" />
        </g>
        {/* Animated teardrops */}
        <motion.ellipse cx={lx + 1} cy={ey + 21} rx={3.5} ry={7}
          fill="#93C5FD" opacity={0.85}
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
        <motion.ellipse cx={rx - 1} cy={ey + 24} rx={3}   ry={6}
          fill="#93C5FD" opacity={0.6}
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: 0.45 }}
        />
      </>
    );
  }

  // happy / default — large shiny eyes
  return (
    <g style={blinkStyle}>
      <circle cx={lx} cy={ey} r={14} fill="#1C0800" />
      <circle cx={rx} cy={ey} r={14} fill="#1C0800" />
      <circle cx={lx - 4} cy={ey - 4} r={4.5} fill="white" />
      <circle cx={rx - 4} cy={ey - 4} r={4.5} fill="white" />
      <circle cx={lx + 5} cy={ey + 5} r={2}   fill="white" opacity={0.45} />
      <circle cx={rx + 5} cy={ey + 5} r={2}   fill="white" opacity={0.45} />
    </g>
  );
}

// ─── Heart nose ──────────────────────────────────────────────────────────────
function HeartNose() {
  return (
    <g>
      <path
        d="M 110 133 C 108 131, 100 127, 100 121 C 100 116, 105 113, 110 117 C 115 113, 120 116, 120 121 C 120 127, 112 131, 110 133"
        fill="#E07888"
      />
      <ellipse cx={106} cy={119} rx={3.2} ry={1.8} fill="#FFB0C0" opacity={0.75} />
    </g>
  );
}

// ─── Mouth ───────────────────────────────────────────────────────────────────
function Mouth({ mood }: { mood: Mood }) {
  const cx = 110, y = 134;
  const stroke = '#C8607A';
  const sw = 2.8;
  const cap = 'round' as const;

  switch (mood) {
    case 'happy':
      return (
        <>
          <path d={`M ${cx - 14} ${y} Q ${cx} ${y + 14} ${cx + 14} ${y}`}
                stroke={stroke} strokeWidth={sw} fill="none" strokeLinecap={cap} />
          {/* Dimples */}
          <circle cx={cx - 21} cy={y + 4} r={2.8} fill="#E8849A" opacity={0.5} />
          <circle cx={cx + 21} cy={y + 4} r={2.8} fill="#E8849A" opacity={0.5} />
        </>
      );
    case 'sleepy':
      return <path d={`M ${cx - 8} ${y + 4} Q ${cx} ${y + 8} ${cx + 8} ${y + 4}`}
                   stroke={stroke} strokeWidth={2} fill="none" strokeLinecap={cap} />;
    case 'playful':
      return <path d={`M ${cx - 15} ${y - 1} Q ${cx} ${y + 18} ${cx + 15} ${y - 1}`}
                   stroke={stroke} strokeWidth={sw} fill="none" strokeLinecap={cap} />;
    case 'excited':
      return (
        <path d={`M ${cx - 16} ${y} Q ${cx} ${y + 20} ${cx + 16} ${y}`}
              stroke={stroke} strokeWidth={sw} strokeLinecap={cap}
              fill="rgba(255,182,193,0.25)" />
      );
    case 'hungry':
      return <ellipse cx={cx} cy={y + 6} rx={8} ry={8}
                      fill="none" stroke={stroke} strokeWidth={sw} />;
    case 'dramatic':
      return <path d={`M ${cx - 11} ${y + 11} Q ${cx} ${y + 3} ${cx + 11} ${y + 11}`}
                   stroke={stroke} strokeWidth={sw} fill="none" strokeLinecap={cap} />;
    default:
      return <path d={`M ${cx - 14} ${y} Q ${cx} ${y + 14} ${cx + 14} ${y}`}
                   stroke={stroke} strokeWidth={sw} fill="none" strokeLinecap={cap} />;
  }
}

// ─── Whiskers ────────────────────────────────────────────────────────────────
function Whiskers() {
  const color = 'rgba(175,115,50,0.50)';
  const sw = 1.2;
  const cap = 'round' as const;
  return (
    <g stroke={color} strokeWidth={sw} strokeLinecap={cap}>
      {/* Left */}
      <line x1={97}  y1={121} x2={50} y2={113} />
      <line x1={95}  y1={127} x2={46} y2={127} />
      <line x1={97}  y1={133} x2={51} y2={141} />
      {/* Right */}
      <line x1={123} y1={121} x2={170} y2={113} />
      <line x1={125} y1={127} x2={174} y2={127} />
      <line x1={123} y1={133} x2={169} y2={141} />
    </g>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function OreoAvatar({
  mood, isPetting, isFeeding, isPlaying, isGrooming, onClick, isLoading,
}: OreoAvatarProps) {
  const [blink, setBlink] = useState(false);
  const blinkTimer = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    function scheduleBlink() {
      blinkTimer.current = setTimeout(() => {
        setBlink(true);
        setTimeout(() => {
          setBlink(false);
          scheduleBlink();
        }, 130);
      }, 2800 + Math.random() * 2400);
    }
    scheduleBlink();
    return () => { if (blinkTimer.current) clearTimeout(blinkTimer.current); };
  }, []);

  const duration  = BOUNCE_DURATION[mood];
  const glowColor = MOOD_GLOW[mood];

  return (
    <div className="flex flex-col items-center">
      <motion.div
        className="relative cursor-pointer select-none"
        onClick={onClick}
        whileTap={{ scale: 0.92 }}
        animate={{
          y: mood === 'excited' ? [0, -18, 0, -14, 0]
           : mood === 'sleepy'  ? [0, -5, 0]
           : [0, -12, 0],
          rotate: mood === 'excited' ? [-3, 3, -3] : [-0.8, 0.8, -0.8],
        }}
        transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Pet sparkles */}
        {isPetting && ['❤️', '✨', '💕', '🌸'].map((s, i) => (
          <motion.span key={i}
            className="absolute text-xl pointer-events-none z-20"
            style={{ left: `${10 + i * 24}%`, top: '-12%' }}
            initial={{ opacity: 0, y: 0, scale: 0 }}
            animate={{ opacity: [0, 1, 0], y: -55, scale: [0, 1.3, 0] }}
            transition={{ duration: 0.95, delay: i * 0.12 }}
          >{s}</motion.span>
        ))}

        {/* Play sparkles */}
        {isPlaying && ['⚡', '🌟', '💨', '⚡'].map((s, i) => (
          <motion.span key={i}
            className="absolute text-xl pointer-events-none z-20"
            style={{ left: `${5 + i * 25}%`, top: `${-5 + (i % 2) * 10}%` }}
            initial={{ opacity: 0, y: 0, scale: 0, rotate: 0 }}
            animate={{ opacity: [0, 1, 0], y: -60, scale: [0, 1.4, 0], rotate: [0, 30, -30, 0] }}
            transition={{ duration: 0.9, delay: i * 0.08 }}
          >{s}</motion.span>
        ))}

        {/* Groom sparkles */}
        {isGrooming && ['✨', '💫', '✨', '💫'].map((s, i) => (
          <motion.span key={i}
            className="absolute text-base pointer-events-none z-20"
            style={{ left: `${8 + i * 24}%`, top: `${0 + (i % 2) * 8}%` }}
            initial={{ opacity: 0, y: 0, scale: 0 }}
            animate={{ opacity: [0, 0.9, 0], y: -40, scale: [0, 1.2, 0] }}
            transition={{ duration: 1.1, delay: i * 0.15 }}
          >{s}</motion.span>
        ))}

        {/* Groom soft glow */}
        {isGrooming && (
          <motion.div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(196,181,253,0.40) 0%, transparent 70%)' }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 0.7, 0], scale: [0.9, 1.2, 0.9] }}
            transition={{ duration: 0.9 }}
          />
        )}

        {/* Feed sparkles */}
        {isFeeding && ['🥕', '🌰', '🫘'].map((s, i) => (
          <motion.span key={i}
            className="absolute text-lg pointer-events-none z-20"
            style={{ left: `${18 + i * 28}%`, top: '-8%' }}
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: [0, 1, 0], y: -44, x: [(i - 1) * 18, (i - 1) * 28] }}
            transition={{ duration: 0.85, delay: i * 0.1 }}
          >{s}</motion.span>
        ))}

        {/* Petting glow */}
        {isPetting && (
          <motion.div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(255,182,193,0.45) 0%, transparent 70%)' }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 0.8, 0], scale: [0.9, 1.3, 0.9] }}
            transition={{ duration: 0.7 }}
          />
        )}

        {/* ── SVG ── */}
        <svg
          viewBox="0 0 220 244"
          width="220"
          height="244"
          style={{ overflow: 'visible' }}
          aria-label="Oreo the hamster"
        >
          <defs>
            <radialGradient id="g-fur" cx="36%" cy="28%" r="70%">
              <stop offset="0%"   stopColor="#F9DCA8" />
              <stop offset="52%"  stopColor="#E8A860" />
              <stop offset="100%" stopColor="#BF7030" />
            </radialGradient>
            <radialGradient id="g-head" cx="34%" cy="26%" r="70%">
              <stop offset="0%"   stopColor="#FAE0B0" />
              <stop offset="48%"  stopColor="#EAAA64" />
              <stop offset="100%" stopColor="#C07232" />
            </radialGradient>
            <radialGradient id="g-belly" cx="50%" cy="36%" r="65%">
              <stop offset="0%"   stopColor="#FFFEFC" />
              <stop offset="100%" stopColor="#FFF2D8" />
            </radialGradient>
            <radialGradient id="g-cheek" cx="42%" cy="36%" r="65%">
              <stop offset="0%"   stopColor="#F6D5A0" />
              <stop offset="100%" stopColor="#D58C44" />
            </radialGradient>
            <radialGradient id="g-ear" cx="38%" cy="30%" r="70%">
              <stop offset="0%"   stopColor="#F5D09A" />
              <stop offset="100%" stopColor="#C07838" />
            </radialGradient>
            <radialGradient id="g-paw" cx="40%" cy="35%" r="65%">
              <stop offset="0%"   stopColor="#F8D0A0" />
              <stop offset="100%" stopColor="#E0A05C" />
            </radialGradient>
          </defs>

          {/* Ambient mood glow behind hamster */}
          <motion.ellipse cx={110} cy={155} rx={105} ry={95}
            fill={glowColor}
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Drop shadow */}
          <ellipse cx="110" cy="240" rx="64" ry="8" fill="rgba(160,88,24,0.13)" />

          {/* Thinking bubble replaces simple dots */}
          {isLoading && <ThinkingBubble />}

          {/* Excited ✦ sparkles around head */}
          {mood === 'excited' && (
            <g>
              <motion.text x={52} y={74} fontSize={12} fill="#FFD700" textAnchor="middle"
                animate={{ y: [74, 57, 74], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}>✦</motion.text>
              <motion.text x={170} y={67} fontSize={10} fill="#FF9EC4" textAnchor="middle"
                animate={{ y: [67, 51, 67], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}>✦</motion.text>
              <motion.text x={38} y={108} fontSize={8}  fill="#93C5FD" textAnchor="middle"
                animate={{ y: [108, 95, 108], opacity: [0.25, 0.9, 0.25] }}
                transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}>✦</motion.text>
              <motion.text x={185} y={102} fontSize={9} fill="#C4B5FD" textAnchor="middle"
                animate={{ y: [102, 90, 102], opacity: [0.3, 0.95, 0.3] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}>✦</motion.text>
            </g>
          )}

          {/* EARS (behind head) */}
          <circle cx="51"  cy="46" r="29" fill="url(#g-ear)" />
          <circle cx="51"  cy="49" r="18" fill="#F4A0BC" />
          <circle cx="51"  cy="51" r="10" fill="#FFB4CC" opacity="0.7" />

          <circle cx="169" cy="46" r="29" fill="url(#g-ear)" />
          <circle cx="169" cy="49" r="18" fill="#F4A0BC" />
          <circle cx="169" cy="51" r="10" fill="#FFB4CC" opacity="0.7" />

          {/* CHEEK POUCHES */}
          <ellipse cx="31"  cy="122" rx="36" ry="33" fill="url(#g-cheek)" />
          <ellipse cx="189" cy="122" rx="36" ry="33" fill="url(#g-cheek)" />
          <ellipse cx="26"  cy="112" rx="12" ry="8"  fill="white" opacity="0.12" transform="rotate(-10,26,112)" />
          <ellipse cx="194" cy="112" rx="12" ry="8"  fill="white" opacity="0.12" transform="rotate(10,194,112)" />

          {/* BODY */}
          <ellipse cx="110" cy="194" rx="70" ry="54" fill="url(#g-fur)" />
          <ellipse cx="110" cy="201" rx="47" ry="39" fill="url(#g-belly)" />
          <ellipse cx="88" cy="170" rx="27" ry="17"  fill="white" opacity="0.10" transform="rotate(-14,88,170)" />

          {/* HEAD */}
          <circle cx="110" cy="108" r="80" fill="url(#g-head)" />
          <ellipse cx="110" cy="116" rx="58" ry="55" fill="#FFF8EE" opacity="0.40" />

          {/* FACIAL FEATURES */}
          <Eyes  mood={mood} blink={blink} />
          <HeartNose />
          <Mouth mood={mood} />
          <Whiskers />

          {/* Cheek blush */}
          <ellipse cx="71"  cy="122" rx="22" ry="14" fill="#FFB0C8" opacity="0.30" />
          <ellipse cx="149" cy="122" rx="22" ry="14" fill="#FFB0C8" opacity="0.30" />

          {/* Head sheen */}
          <ellipse cx="84" cy="72" rx="25" ry="17" fill="white" opacity="0.12" transform="rotate(-22,84,72)" />

          {/* Sleepy Zzz */}
          {mood === 'sleepy' && (
            <motion.text x="158" y="68" fontSize="16" fill="#9FA8C8" fontWeight="bold"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.2, repeat: Infinity }}>Zzz</motion.text>
          )}

          {/* PAWS */}
          <ellipse cx="71"  cy="229" rx="24" ry="13" fill="url(#g-paw)" />
          <ellipse cx="59"  cy="226" rx="9"  ry="6.5" fill="#E0A050" />
          <ellipse cx="71"  cy="230" rx="9"  ry="6.5" fill="#E0A050" />
          <ellipse cx="83"  cy="226" rx="9"  ry="6.5" fill="#E0A050" />
          <ellipse cx="59"  cy="223" rx="4.5" ry="2.8" fill="#C88030" opacity="0.4" />
          <ellipse cx="71"  cy="228" rx="4.5" ry="2.8" fill="#C88030" opacity="0.4" />
          <ellipse cx="83"  cy="223" rx="4.5" ry="2.8" fill="#C88030" opacity="0.4" />

          <ellipse cx="149" cy="229" rx="24" ry="13" fill="url(#g-paw)" />
          <ellipse cx="137" cy="226" rx="9"  ry="6.5" fill="#E0A050" />
          <ellipse cx="149" cy="230" rx="9"  ry="6.5" fill="#E0A050" />
          <ellipse cx="161" cy="226" rx="9"  ry="6.5" fill="#E0A050" />
          <ellipse cx="137" cy="223" rx="4.5" ry="2.8" fill="#C88030" opacity="0.4" />
          <ellipse cx="149" cy="228" rx="4.5" ry="2.8" fill="#C88030" opacity="0.4" />
          <ellipse cx="161" cy="223" rx="4.5" ry="2.8" fill="#C88030" opacity="0.4" />
        </svg>
      </motion.div>

      <motion.p
        className="mt-1 text-xs text-gray-400 select-none"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      >
        {isLoading ? 'Oreo is thinking... 🐹' : 'tap Oreo to talk ✨'}
      </motion.p>
    </div>
  );
}
