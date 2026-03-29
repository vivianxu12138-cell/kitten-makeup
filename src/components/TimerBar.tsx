import { motion } from 'framer-motion'

type TimerBarProps = {
  /** 0–1 remaining fraction (1 = full time left) */
  progress: number
  /** e.g. phase name */
  title: string
  /** e.g. "6s" */
  caption: string
}

export function TimerBar({ progress, title, caption }: TimerBarProps) {
  const p = Math.max(0, Math.min(1, progress))

  return (
    <div className="w-full max-w-3xl px-1 sm:px-2">
      <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <span className="text-2xl font-extrabold tracking-tight text-stone-800 sm:text-3xl md:text-4xl">
          {title}
        </span>
        <span className="tabular-nums text-2xl font-bold text-sage sm:text-3xl md:text-4xl">
          {caption}
        </span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-cream-dark sm:h-3.5 md:h-4">
        <motion.div
          className="h-full rounded-full bg-sage"
          initial={false}
          animate={{ width: `${p * 100}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 24 }}
        />
      </div>
    </div>
  )
}
