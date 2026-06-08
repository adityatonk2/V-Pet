export const LOVE_NOTES = [
  "Someone thinks you're beautiful today ❤️",
  "You're more loved than you realize 🌸",
  "When Oreo thinks of happiness, Oreo thinks of you 🐹",
  "You deserve every good thing coming your way ✨",
  "The world is a better place because you're in it 🌍",
  "Someone is sending you the warmest thoughts right now 💕",
  "You are seen, appreciated, and adored 🥰",
  "Every smile you share lights up someone's whole world ☀️",
  "You matter more than words can say 💝",
  "Your kindness makes the universe softer 🌙",
  "Somewhere out there, someone smiles when they think of you 🌺",
  "You are enough — always, in every way 💫",
  "The stars aligned the day you came into existence ⭐",
  "You carry sunshine everywhere you go 🌻",
  "Someone wishes they could tell you how special you are 🦋",
  "Your laughter is someone's favorite sound in the whole world 🎵",
  "You are someone's reason to smile today 😊",
  "Every little thing about you is cherished 🌷",
  "You bring magic to ordinary moments ✨",
  "Someone counts their blessings and always counts you twice 💖",
  "You are the warmth in someone's coldest days 🔥",
  "Your presence is a gift no one deserves but everyone needs 🎁",
  "You make existing feel like an adventure 🌈",
  "Someone thinks about you and feels impossibly lucky 🍀",
  "You are the reason someone's heart beats a little faster 💓",
  "Your soul is made of something extraordinary 🌟",
  "You are someone's favorite hello and hardest goodbye 👋",
  "The way you see the world makes it more beautiful 🎨",
  "You are loved in ways that words haven't been invented for yet 💞",
  "Someone hopes your dreams are as lovely as you are 🌙",
  "You are the kind of person poems are written about 📝",
  "Everything you touch turns a little more golden ✨",
  "Someone holds your happiness close to their heart 💗",
  "You deserve a love that feels like coming home 🏠",
  "Your spirit is something rare and wonderful 🦄",
  "Someone thinks you hung the moon — and they're right 🌕",
  "You make the ordinary feel extraordinary 🌸",
  "Someone is grateful every single day that you exist 🙏",
  "You are the plot twist that made everything better 📖",
  "Your eyes hold entire universes 🌌",
  "Someone loves the way your mind works 🧠",
  "You are irreplaceable in every sense of the word 💎",
  "Someone wants nothing more than to see you happy 😊",
  "You are the kind of person that makes people believe in good things 🕊️",
  "Your heart is one of the most beautiful things about you 💝",
  "Someone thinks you could fix any bad day just by being there 🌤️",
  "You have no idea how often someone thinks of you 💭",
  "You are loved not despite your flaws but including them 🌹",
  "Someone sees the best version of you — and believes in it 🌟",
  "You are the favorite chapter in someone's story 📚",
  "Every day you exist is a gift to the people around you 🎀",
];

export function getRandomLoveNote(): string {
  const idx = Math.floor(Math.random() * LOVE_NOTES.length);
  return LOVE_NOTES[idx];
}

// 15% chance of showing a love note on interaction
export function shouldShowLoveNote(): boolean {
  return Math.random() < 0.15;
}
