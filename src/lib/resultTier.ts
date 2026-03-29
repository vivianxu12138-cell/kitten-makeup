export type ResultTier = 'grumpy' | 'confused' | 'neutral' | 'happy' | 'superstar'

export interface ResultCopy {
  tier: ResultTier
  title: string
  line: string
}

export function getResultTier(score: number): ResultTier {
  if (score <= 20) return 'grumpy'
  if (score <= 40) return 'confused'
  if (score <= 60) return 'neutral'
  if (score <= 80) return 'happy'
  return 'superstar'
}

export function getResultCopy(score: number): ResultCopy {
  const tier = getResultTier(score)
  const table: Record<ResultTier, Omit<ResultCopy, 'tier'>> = {
    grumpy: {
      title: 'Grumpy',
      line: 'Hiss... try again.',
    },
    confused: {
      title: 'Confused',
      line: 'Meow? Is this me?',
    },
    neutral: {
      title: 'Neutral',
      line: 'Not bad, I guess.',
    },
    happy: {
      title: 'Happy',
      line: 'Looking sharp!',
    },
    superstar: {
      title: 'Superstar',
      line: "I'm the Queen of the Meow-walk!",
    },
  }
  return { tier, ...table[tier] }
}
