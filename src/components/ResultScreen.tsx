import { motion } from 'framer-motion'
import { getResultCopy } from '../lib/resultTier'

type ResultScreenProps = {
  score: number
  onPlayAgain: () => void
}

export function ResultScreen({ score, onPlayAgain }: ResultScreenProps) {
  const copy = getResultCopy(score)

  return (
    <motion.div
      className="flex w-full max-w-2xl flex-col items-center gap-6 rounded-3xl border-2 border-stone-200/90 bg-white/95 px-5 py-8 text-center shadow-sm sm:gap-8 sm:px-10 sm:py-12"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
    >
      <p className="text-2xl font-extrabold uppercase tracking-[0.12em] text-dusty-rose-deep sm:text-3xl md:text-4xl">
        Your score
      </p>
      <p className="text-[5rem] font-black tabular-nums leading-none text-stone-800 sm:text-[6.5rem] md:text-[7.5rem]">
        {score}
      </p>
      <div className="max-w-xl px-2">
        <p className="text-3xl font-extrabold text-stone-900 sm:text-4xl md:text-5xl">
          {copy.title}
        </p>
        <p className="mt-4 text-2xl font-medium leading-snug text-stone-600 sm:text-3xl md:text-4xl">
          {copy.line}
        </p>
      </div>
      <p className="text-xl font-semibold leading-snug text-stone-500 sm:text-2xl md:text-3xl">
        20 points per match · 100 max
      </p>
      <button
        type="button"
        onClick={onPlayAgain}
        className="rounded-full bg-sage px-12 py-5 text-2xl font-extrabold text-white shadow-md transition hover:brightness-105 sm:px-16 sm:py-6 sm:text-3xl md:text-4xl"
      >
        Play again
      </button>
    </motion.div>
  )
}
