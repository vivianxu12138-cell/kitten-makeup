import type { CategoryDef, CurrentKitten, Template } from '../types'

/** Four Elite Kitten templates — memorize one per round */
export const TEMPLATES: Template[] = [
  {
    id: 'elite-1',
    name: 'Runway Ruby',
    eyes: 'emerald-green',
    cheeks: 'soft-peach',
    collar: 'silk-bowtie',
    headwear: 'french-beret',
    furSparkles: 'subtle-stars',
  },
  {
    id: 'elite-2',
    name: 'Coastal Cleo',
    eyes: 'ocean-blue',
    cheeks: 'heart-stamps',
    collar: 'pearl-necklace',
    headwear: 'flower-crown',
    furSparkles: 'diamond-dust',
  },
  {
    id: 'elite-3',
    name: 'Golden Gizmo',
    eyes: 'golden-honey',
    cheeks: 'soft-peach',
    collar: 'golden-bell',
    headwear: 'tiny-tiara',
    furSparkles: 'subtle-stars',
  },
  {
    id: 'elite-4',
    name: 'Paris Puff',
    eyes: 'ocean-blue',
    cheeks: 'soft-peach',
    collar: 'silk-bowtie',
    headwear: 'french-beret',
    furSparkles: 'diamond-dust',
  },
]

export const CATEGORIES: CategoryDef[] = [
  {
    id: 'eyes',
    label: 'Eyes',
    options: [
      { id: 'emerald-green', label: 'Emerald Green' },
      { id: 'ocean-blue', label: 'Ocean Blue' },
      { id: 'golden-honey', label: 'Golden Honey' },
    ],
  },
  {
    id: 'cheeks',
    label: 'Cheeks',
    options: [
      { id: 'soft-peach', label: 'Soft Peach Blush' },
      { id: 'heart-stamps', label: 'Tiny Heart Stamps' },
    ],
  },
  {
    id: 'collar',
    label: 'Collar',
    options: [
      { id: 'silk-bowtie', label: 'Silk Bowtie' },
      { id: 'pearl-necklace', label: 'Pearl Necklace' },
      { id: 'golden-bell', label: 'Golden Bell' },
    ],
  },
  {
    id: 'headwear',
    label: 'Headwear',
    options: [
      { id: 'french-beret', label: 'French Beret' },
      { id: 'flower-crown', label: 'Flower Crown' },
      { id: 'tiny-tiara', label: 'Tiny Tiara' },
    ],
  },
  {
    id: 'furSparkles',
    label: 'Fur Sparkles',
    options: [
      { id: 'subtle-stars', label: 'Subtle Stars' },
      { id: 'diamond-dust', label: 'Diamond Dust' },
    ],
  },
]

export const POINTS_PER_CATEGORY = 20

export function scoreAgainstTemplate(
  applied: CurrentKitten,
  target: Template,
): number {
  let pts = 0
  const keys: (keyof CurrentKitten)[] = [
    'eyes',
    'cheeks',
    'collar',
    'headwear',
    'furSparkles',
  ]
  for (const k of keys) {
    if (applied[k] === target[k]) pts += POINTS_PER_CATEGORY
  }
  return pts
}
