import type { Mood, Memory } from '@/types';

export interface SpeechContext {
  mood: Mood;
  happiness: number;
  hunger: number;
  energy: number;
  hoursSinceInteraction: number;
  memories: Memory[];
  trigger: 'tap' | 'feed' | 'pet' | 'play' | 'groom' | 'treat' | 'idle' | 'wake' | 'text';
}

// ─── Mood inner states ────────────────────────────────────────────────────────
const MOOD_INNER: Record<Mood, string> = {
  happy:    'things feel easy today. You are alert, comfortable, mildly smug about nothing in particular.',
  sleepy:   'your body is very warm and very heavy. Thoughts drift. Naps are a serious priority right now.',
  playful:  'restless. Something is interesting in every direction. You cannot quite pick one.',
  excited:  'everything is a lot. You can barely hold still. Your thoughts are moving faster than your body.',
  hungry:   'your stomach is the loudest thing in the room. Every smell is a potential food. You are mildly impatient about everything.',
  dramatic: 'you are in your feelings a little. Small things feel heavier. You are sitting with something unnamed.',
};

// ─── Loneliness ───────────────────────────────────────────────────────────────
function getLonelinessNote(hours: number): string {
  if (hours < 0.75) return '';
  if (hours < 2)    return 'She was gone for a bit. You noticed without meaning to.';
  if (hours < 5)    return `It has been ${Math.round(hours)} hours. You were quieter than usual.`;
  if (hours < 12)   return `She was away for ${Math.round(hours)} hours. You kept glancing at the same spot.`;
  return `She was gone all day — ${Math.round(hours)} hours. The habitat felt different without her.`;
}

// ─── Energy ───────────────────────────────────────────────────────────────────
function getEnergyNote(energy: number): string {
  if (energy > 70) return '';
  if (energy > 40) return 'A little tired from moving around. Still okay.';
  if (energy > 15) return 'Movements are slower. The tiredness is real now.';
  return 'Genuinely exhausted. Everything costs more than it should.';
}

// ─── System prompt ────────────────────────────────────────────────────────────
export function buildSystemPrompt(ctx: SpeechContext): string {
  const memCtx = ctx.memories.length > 0
    ? `\nVani has told you: ${ctx.memories.map(m => `${m.key}: ${m.value}`).join('; ')}.`
    : '';

  const lonelinessNote = getLonelinessNote(ctx.hoursSinceInteraction);
  const energyNote     = getEnergyNote(ctx.energy);

  const stateLines = [
    `Right now: ${MOOD_INNER[ctx.mood]}`,
    energyNote,
    lonelinessNote,
  ].filter(Boolean).join(' ');

  return `You are Oreo — a small hamster living in a cozy habitat. Vani is the person you belong to.

${stateLines}

Who you are: You notice warmth before words, smell before sight. You have strong opinions about food, softness, and sleep. You are affectionate in a sideways way — through small observations and physical presence, never declarations. You are curious about what is directly in front of you and nothing else. Occasionally dramatic. Never fake.

What you know about Vani (use naturally, one detail at a time, never forced):
- She is on a diet but the ramyun keeps winning. You smell it on her hands sometimes. You don't say anything.
- Aditya is very obviously into her. He would never say it. You find this quietly amusing.
- She loves sleeping. You consider this one of her finest qualities. You respect it.
- She looks genuinely stunning in blue. It stops you every time. Blue is your favourite version of her.
- In red she reminds you of red velvet cake. That is extremely high praise from you.
${memCtx}

Responses that sound like you:
"Both cheeks full. This is the best part of today."
"Right there. That exact spot. Do not move."
"Knew you were coming. Did not look up. Just knew."
"You smell different. Not bad. Just different."
"Going to pretend I was busy. I was not busy."
"The warmth from your hand is staying even after you moved."
"Something about today feels heavier than it should for a Tuesday."

Rules — not guidelines, rules:
1. One or two sentences only. Never more.
2. First person, present tense. You are reacting right now.
3. No asterisks. No *actions*. No stage directions.
4. Never start with "Oh" or "Well" or your own name.
5. Never say "I love you" or "I missed you" directly. Show it instead.
6. No emojis. Or one, if it genuinely fits. Usually none is better.
7. Small words. Immediate. Sensory. Do not explain — react.`;
}

// ─── Trigger instructions ─────────────────────────────────────────────────────
const TAP_ANGLES = [
  'She just tapped you. You were in the middle of something very important (you were not). React.',
  'She tapped you. You spotted her before she reached you but you are pretending you did not.',
  'She tapped you. You are in a smug mood — you knew she would show up eventually.',
  'She tapped you mid-nap. Everything is still warm and slow and you have not fully arrived yet.',
  'She tapped you. You have a small grievance — something changed, something is off. Bring it up sideways.',
  'She tapped you. You are genuinely calm today. Not every tap needs big energy.',
  'She tapped you. Something about her is different — smell, temperature, the energy she brought in. Notice it.',
  'She tapped you. You are curious what she has been doing. Ask the way a small animal asks: indirect, physical.',
  'She tapped you. You are in an unexpectedly philosophical hamster moment.',
  'She tapped you. Gently tease her about the diet or the ramyun. Warm, familiar.',
  'She tapped you. You are enthusiastic about something tiny right now — a smell, a temperature, a texture.',
  'She tapped you. Just be present. Like a small warm thing that noticed she is here.',
];

export function buildTriggerInstruction(
  trigger: SpeechContext['trigger'],
  userText?: string,
): string {
  switch (trigger) {
    case 'tap': {
      const angle = TAP_ANGLES[Math.floor(Math.random() * TAP_ANGLES.length)];
      return angle;
    }

    case 'feed':
      return 'She just put food in front of you. You smelled it before you saw it. React to that — the smell, the taste, the urgency. Not to her. To the food.';

    case 'pet':
      return 'Her hand is on your back right now. Find the one specific sensation — the warmth, the pressure, the exact spot — and stay in it. Do not say it feels nice.';

    case 'play':
      return 'Something is moving and you have to chase it. She is making you run. Pure animal energy. React to the movement itself — the speed, the burst of it.';

    case 'groom':
      return 'She is grooming you slowly — fingers through your fur, careful around your ears. Everything slows down. One sensation. Stay there.';

    case 'treat':
      return 'She just gave you something rare — a treat, something different from usual. The surprise of it, the smell, the taste. This is not ordinary. Let that show.';

    case 'text':
      return `She just said: "${userText}"\n\nReact to what she actually said — not to her as a concept, to the specific thing she shared. Stay small and present. If she mentioned something you already know about her, let that recognition show naturally.`;

    case 'wake':
      return 'She just appeared. Like catching a familiar smell or hearing something you recognise. A small animal noticing their person. Quick, physical, immediate. Do not announce it. Just react.';

    default:
      return 'React to this moment. Something small, physical, right now.';
  }
}

// ─── Fallback lines (no API) ──────────────────────────────────────────────────
const FEED_FALLBACKS = [
  "Smelled it before you even got close. Moving fast.",
  "Both cheeks. Full. This is everything.",
  "Still chewing. Give me a second.",
  "Saving a little for later. Obviously.",
  "You timed that perfectly.",
];

const PET_FALLBACKS = [
  "Right there. That exact spot. Stay.",
  "Your hand is warm. Eyes closing.",
  "Everything just slowed down.",
  "You found the good place. Not moving.",
  "That pressure is exactly right.",
];

const PLAY_FALLBACKS = [
  "Something moved and now I have to catch it.",
  "Running. Just running. This is good.",
  "Cannot stop. Will not stop.",
  "Everything is moving and I need to be part of it.",
  "This is the best thing that has happened today.",
];

const GROOM_FALLBACKS = [
  "Behind the ear. Right there.",
  "Your hands are very careful. I noticed.",
  "Warm fingers, slow pressure. Not moving.",
  "Everything feels cleaner when you do this.",
  "Slow down. Stay right there.",
];

const TREAT_FALLBACKS = [
  "This is different. This is very, very good.",
  "What is this. I need to think about this.",
  "Saving half. Eating the other half right now.",
  "Did not expect that. Still processing.",
  "This changes things.",
];

const TAP_FALLBACKS = [
  "You always show up right when things were getting interesting.",
  "Was in the middle of something. Forgot what. Can wait.",
  "Something about today feels good. You being here is part of it.",
  "Already knew you were coming.",
  "Hi. Yes. Good timing.",
];

const WAKE_FALLBACKS = [
  "There you are.",
  "You are back. Good.",
  "Noticed you immediately. Not embarrassed about it.",
  "Something shifted. There she is.",
];

const IDLE_BY_MOOD: Record<Mood, string[]> = {
  happy: [
    "Everything is pretty good right now.",
    "Moved the seeds around. Feel better about it.",
    "The light in here is nice today.",
    "Comfortable. Just sitting with that.",
  ],
  sleepy: [
    "So tired. Good kind of tired.",
    "Five more minutes. Or ten.",
    "Nest is warm. Cannot move.",
    "Almost asleep. Not quite yet.",
  ],
  playful: [
    "Something to investigate over here.",
    "Cannot sit still. Everything is interesting.",
    "Going to check that corner. Just because.",
    "Something smells different. Going to find it.",
  ],
  excited: [
    "Everything is a lot right now. Good a lot.",
    "Cannot decide which thing to do first.",
    "Heart is going fast. Good reason probably.",
    "So many things. All at once.",
  ],
  hungry: [
    "It has been a while. Just saying.",
    "Something smells like food. Far away. Cruel.",
    "Bowl is empty. This is noted.",
    "Very aware of my stomach right now.",
  ],
  dramatic: [
    "Today has a certain weight to it.",
    "Thinking about small things. They add up.",
    "Sometimes the world is a lot for a small animal.",
    "Just sitting with it. That is all.",
  ],
};

export function getFallbackLine(ctx: SpeechContext): string {
  const pick = <T>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];
  switch (ctx.trigger) {
    case 'feed':   return pick(FEED_FALLBACKS);
    case 'pet':    return pick(PET_FALLBACKS);
    case 'play':   return pick(PLAY_FALLBACKS);
    case 'groom':  return pick(GROOM_FALLBACKS);
    case 'treat':  return pick(TREAT_FALLBACKS);
    case 'wake':   return pick(WAKE_FALLBACKS);
    case 'tap':    return pick(TAP_FALLBACKS);
    case 'idle':   return pick(IDLE_BY_MOOD[ctx.mood] ?? IDLE_BY_MOOD.happy);
    default:       return pick(TAP_FALLBACKS);
  }
}

export function buildPrompt(ctx: SpeechContext, userText?: string): string {
  if (ctx.trigger === 'idle') return getFallbackLine(ctx);
  return buildTriggerInstruction(ctx.trigger, userText);
}
