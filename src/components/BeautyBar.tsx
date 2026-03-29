import { Crown, Eye, Heart, Link2, Sparkles } from 'lucide-react'
import type { CategoryId } from '../types'

const BAR: { category: CategoryId; label: string; Icon: typeof Eye }[] = [
  { category: 'eyes', label: 'Eyes', Icon: Eye },
  { category: 'cheeks', label: 'Cheeks', Icon: Heart },
  { category: 'collar', label: 'Collar', Icon: Link2 },
  { category: 'headwear', label: 'Headwear', Icon: Crown },
  { category: 'furSparkles', label: 'Sparkles', Icon: Sparkles },
]

type BeautyBarProps = {
  activeCategory: CategoryId | null
  onOpenCategory: (c: CategoryId) => void
}

export function BeautyBar({ activeCategory, onOpenCategory }: BeautyBarProps) {
  return (
    <nav
      className="flex w-full max-w-4xl flex-col gap-3"
      aria-label="Beauty bar"
    >
      <p className="text-center text-xl font-extrabold text-stone-800 sm:text-2xl md:text-3xl">
        Tap a category → pick a style
      </p>
      <div className="flex items-stretch justify-between gap-1 rounded-[2rem] border-2 border-stone-200/90 bg-white/90 px-1 py-2 shadow-sm backdrop-blur-sm sm:gap-2 sm:px-2 sm:py-3">
        {BAR.map(({ category, label, Icon }) => {
          const active = activeCategory === category
          return (
            <button
              key={category}
              type="button"
              onClick={() => onOpenCategory(category)}
              title={label}
              aria-label={label}
              aria-pressed={active}
              className={[
                'flex min-w-0 flex-1 flex-col items-center gap-1 rounded-2xl py-2.5 transition-colors sm:gap-2 sm:py-3',
                active
                  ? 'bg-sage-muted/50 text-stone-900'
                  : 'text-stone-600 hover:bg-cream hover:text-stone-900',
              ].join(' ')}
            >
              <Icon
                className="h-8 w-8 shrink-0 sm:h-10 sm:w-10 md:h-12 md:w-12"
                strokeWidth={1.75}
                aria-hidden
              />
              <span className="max-w-full px-0.5 text-center text-sm font-extrabold leading-tight tracking-wide sm:text-base md:text-lg">
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
