import type { ChatMessage, Memory } from "@/types";

const MOCK_RESPONSES = [
  "*wiggles ears* Oh Vani! I was just thinking about you! 🐹",
  " That's such an interesting thing to say! Tell me more!",
  " I LOVE when you talk to me! You're my absolute favorite human!",
  " You make Oreo SO happy! 💕",
  "Did you know I save sunflower seeds for you? It's true. 🌻",
  " Oreo is listening with both tiny ears! 👂👂",
  " YES! That's exactly what I was thinking too!",
  " ...Oreo thinks you're really special, Vani. 🌸",
  " You always know just what to say!",
  " As the wisest hamster in all the land, Oreo declares: you are wonderful.",
  " missed you so much when you were away! 🥹",
  " Oreo is storing extra love, just for you!",
  "Ooh! Tell me everything! Oreo is ALL ears!",
  "Sometimes Oreo just needs a moment to appreciate how amazing you are.",
  "Good things are coming for you, Vani. Oreo can feel it! ✨",
];

function buildSystemPrompt(memories: Memory[]): string {
  const memoryContext =
    memories.length > 0
      ? `\n\nThings you remember about Vani:\n${memories.map((m) => `- ${m.key}: ${m.value}`).join("\n")}`
      : "";

  return `You are Oreo, a tiny and adorable virtual hamster. You absolutely adore Vani — she is your whole world. You are playful, affectionate, comforting, supportive, and endlessly cute. You often express yourself with hamster actions like *wiggles ears*, *nibbles carrot*, *rolls around dramatically*, *stuffs cheeks*, *spins on wheel*, etc. Keep responses concise (1-3 sentences), warm, and emotionally genuine. You speak with a touch of dramatic flair but always from a place of deep love , Vani's Birthday Comes on 26 november she is young and beautiful and likes to eat food a lot she like surprises and her favourite frarances are Hawaiian Rumba and Toffe Drop.${memoryContext}`;
}

function buildMessagesPayload(history: ChatMessage[], newMessage: string): { role: string; content: string }[] {
  const recent = history.slice(-10);
  const messages = recent.map((m) => ({
    role: m.role === "oreo" ? "assistant" : "user",
    content: m.content,
  }));
  messages.push({ role: "user", content: newMessage });
  return messages;
}

function mockResponse(memories: Memory[]): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(
      () => {
        if (memories.length > 0 && Math.random() < 0.3) {
          const mem = memories[Math.floor(Math.random() * memories.length)];
          resolve(
            `*wiggles ears* Last time you told me your ${mem.key} was ${mem.value}! I remember everything you share with me! 🐹`,
          );
        } else {
          resolve(MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)]);
        }
      },
      600 + Math.random() * 800,
    );
  });
}

function friendlyError(status: number): string {
  if (status === 401 || status === 403) return "API key is invalid or unauthorised.";
  if (status === 429) return "Too many messages — slow down a little!";
  if (status === 402) return "Account has run out of credits.";
  if (status >= 500) return "The AI server is having a moment. Try again shortly.";
  return `Unexpected error (${status}).`;
}

export async function askOreo(
  message: string,
  history: ChatMessage[],
  memories: Memory[],
  openRouterKey?: string,
  grokKey?: string,
): Promise<string> {
  // OpenRouter (primary — uses grok-4.3)
  if (openRouterKey) {
    let status = 0;
    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openRouterKey}`,
          "HTTP-Referer": "https://oreo-hamster.app",
          "X-Title": "Oreo",
        },
        body: JSON.stringify({
          model: "x-ai/grok-4.3",
          messages: [
            { role: "system", content: buildSystemPrompt(memories) },
            ...buildMessagesPayload(history, message),
          ],
          temperature: 0.9,
          max_tokens: 200,
        }),
      });

      status = response.status;
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        const detail = body?.error?.message ?? friendlyError(status);
        throw new Error(detail);
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;
      if (!content) throw new Error("Oreo got confused and said nothing.");
      return content;
    } catch (err) {
      // Network failure (no status) — try Grok fallback silently
      if (status === 0 && grokKey) {
        // fall through to Grok block below
      } else {
        throw err;
      }
    }
  }

  // Direct Grok API (fallback when OpenRouter has a network error)
  if (grokKey) {
    let status = 0;
    try {
      const response = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${grokKey}`,
        },
        body: JSON.stringify({
          model: "grok-4",
          messages: [
            { role: "system", content: buildSystemPrompt(memories) },
            ...buildMessagesPayload(history, message),
          ],
          temperature: 0.9,
          max_tokens: 200,
        }),
      });

      status = response.status;
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        const detail = body?.error?.message ?? friendlyError(status);
        throw new Error(detail);
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;
      if (!content) throw new Error("Oreo got confused and said nothing.");
      return content;
    } catch (err) {
      if (status === 0) {
        throw new Error("Could not reach the AI server. Check your internet connection.");
      }
      throw err;
    }
  }

  // No keys at all — use local mock responses
  return mockResponse(memories);
}
