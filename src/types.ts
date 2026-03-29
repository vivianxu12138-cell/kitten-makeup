export type CategoryId =
  | 'eyes'
  | 'cheeks'
  | 'collar'
  | 'headwear'
  | 'furSparkles'

/** Applied makeup / accessories — option id per category or null if unset */
export interface CurrentKitten {
  eyes: string | null
  cheeks: string | null
  collar: string | null
  headwear: string | null
  furSparkles: string | null
}

export type GamePhase = 'memory' | 'play' | 'result'

export interface Template {
  id: string
  name: string
  eyes: string
  cheeks: string
  collar: string
  headwear: string
  furSparkles: string
}

export interface OptionItem {
  id: string
  label: string
}

export interface CategoryDef {
  id: CategoryId
  label: string
  options: OptionItem[]
}
