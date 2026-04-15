export interface Word {
  id: number
  text: string
  side: 'kind' | 'hurtful'
  emoji: string
  wheel: string
}

export const INITIAL_WORDS: Omit<Word, 'id'>[] = [
  // KIND / REPAIR — from the Team Game scenario
  { text: "I'm sorry — that was not fair", side: "kind", emoji: "💚", wheel: "Emotional" },
  { text: "Apologizing IN FRONT of the group", side: "kind", emoji: "🫂", wheel: "Physical" },
  { text: "It was just a mistake — everyone makes them", side: "kind", emoji: "💬", wheel: "Mental" },
  { text: "Listening without making excuses", side: "kind", emoji: "👂", wheel: "Mental" },
  { text: "Passing to Alex in the next game", side: "kind", emoji: "🤝", wheel: "Spiritual" },
  { text: "You're still a good teammate", side: "kind", emoji: "⭕", wheel: "Spiritual" },
  { text: "Sitting with Alex after the game", side: "kind", emoji: "🌿", wheel: "Spiritual" },
  { text: "Even if I meant it as a joke — Alex didn't feel it that way", side: "kind", emoji: "🗣️", wheel: "Mental" },
  { text: "Standing up straight and looking Alex in the eye", side: "kind", emoji: "🙌", wheel: "Physical" },
  { text: "Checking in: Are you okay?", side: "kind", emoji: "🪨", wheel: "Emotional" },
  // HURTFUL — from the Team Game scenario
  { text: "Nice one — thanks for ruining it", side: "hurtful", emoji: "😠", wheel: "Emotional" },
  { text: "Saying it IN FRONT of everyone", side: "hurtful", emoji: "👥", wheel: "Physical" },
  { text: "The room going quiet — no one stands up for Alex", side: "hurtful", emoji: "🚫", wheel: "Spiritual" },
  { text: "Jordan staying silent and not apologizing", side: "hurtful", emoji: "💔", wheel: "All four" },
  { text: "Treating it like a joke", side: "hurtful", emoji: "💢", wheel: "Mental" },
  { text: "Ignoring Alex for the rest of the game", side: "hurtful", emoji: "❌", wheel: "Spiritual" },
  { text: "Not checking if Alex was okay", side: "hurtful", emoji: "😒", wheel: "Emotional" },
]

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}
