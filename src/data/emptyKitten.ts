import type { CurrentKitten, Template } from '../types'

export const EMPTY_KITTEN: CurrentKitten = {
  eyes: null,
  cheeks: null,
  collar: null,
  headwear: null,
  furSparkles: null,
}

export function templateToLook(t: Template): CurrentKitten {
  return {
    eyes: t.eyes,
    cheeks: t.cheeks,
    collar: t.collar,
    headwear: t.headwear,
    furSparkles: t.furSparkles,
  }
}
