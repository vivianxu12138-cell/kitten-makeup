import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BeautyBar } from './components/BeautyBar'
import { KittenCanvas } from './components/KittenCanvas'
import { ProductDrawer } from './components/ProductDrawer'
import { ResultScreen } from './components/ResultScreen'
import { TimerBar } from './components/TimerBar'
import { CATEGORIES, scoreAgainstTemplate, TEMPLATES } from './data/gameData'
import { EMPTY_KITTEN, templateToLook } from './data/emptyKitten'
import { getResultTier } from './lib/resultTier'
import type {
  CategoryId,
  CurrentKitten,
  GamePhase,
  Template,
} from './types'

const MEMORY_MS = 8000
const PLAY_MS = 20000

function pickTemplate(): Template {
  return TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)]!
}

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('memory')
  const [targetTemplate, setTargetTemplate] = useState<Template>(pickTemplate)
  const [currentKitten, setCurrentKitten] = useState<CurrentKitten>(EMPTY_KITTEN)
  const [drawerCategory, setDrawerCategory] = useState<CategoryId | null>(null)
  const [memoryLeftMs, setMemoryLeftMs] = useState(MEMORY_MS)
  const [playLeftMs, setPlayLeftMs] = useState(PLAY_MS)

  const startRound = useCallback(() => {
    setTargetTemplate(pickTemplate())
    setCurrentKitten({ ...EMPTY_KITTEN })
    setDrawerCategory(null)
    setPhase('memory')
    setMemoryLeftMs(MEMORY_MS)
    setPlayLeftMs(PLAY_MS)
  }, [])

  useEffect(() => {
    if (phase !== 'memory') return
    const start = performance.now()
    const id = window.setInterval(() => {
      const elapsed = performance.now() - start
      const left = Math.max(0, MEMORY_MS - elapsed)
      setMemoryLeftMs(left)
      if (left <= 0) {
        window.clearInterval(id)
        setPlayLeftMs(PLAY_MS)
        setPhase('play')
      }
    }, 50)
    return () => window.clearInterval(id)
  }, [phase])

  useEffect(() => {
    if (phase !== 'play') return
    const start = performance.now()
    const id = window.setInterval(() => {
      const elapsed = performance.now() - start
      const left = Math.max(0, PLAY_MS - elapsed)
      setPlayLeftMs(left)
      if (left <= 0) {
        window.clearInterval(id)
        setPhase('result')
      }
    }, 50)
    return () => window.clearInterval(id)
  }, [phase])

  const memoryLook = useMemo(
    () => templateToLook(targetTemplate),
    [targetTemplate],
  )

  const finalScore = useMemo(
    () => scoreAgainstTemplate(currentKitten, targetTemplate),
    [currentKitten, targetTemplate],
  )

  const resultTier =
    phase === 'result' ? getResultTier(finalScore) : undefined

  const onSelectOption = (category: CategoryId, optionId: string) => {
    setCurrentKitten((prev) => ({ ...prev, [category]: optionId }))
  }

  const categoryDef = drawerCategory
    ? CATEGORIES.find((c) => c.id === drawerCategory)
    : undefined

  const selectedInDrawer =
    drawerCategory && currentKitten[drawerCategory]
      ? currentKitten[drawerCategory]
      : null

  return (
    <div className="min-h-svh bg-cream bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgba(255,255,255,0.95),transparent_55%)] font-sans text-stone-700">
      <div className="mx-auto flex min-h-svh max-w-4xl flex-col items-center px-4 pb-10 pt-5 sm:px-8">
        <header className="mb-4 text-center">
          <p className="text-lg font-bold uppercase tracking-[0.12em] text-sage sm:text-xl md:text-2xl">
            Elite Kitten
          </p>
          <h1 className="mt-2 text-5xl font-extrabold tracking-tight text-stone-800 sm:text-6xl md:text-7xl">
            Makeover
          </h1>
        </header>

        {phase === 'memory' && (
          <TimerBar
            title="Step 1 · Memorize the look"
            caption={`${Math.ceil(memoryLeftMs / 1000)}s left`}
            progress={memoryLeftMs / MEMORY_MS}
          />
        )}
        {phase === 'play' && (
          <TimerBar
            title="Step 2 · Recreate it"
            caption={`${Math.ceil(playLeftMs / 1000)}s left`}
            progress={playLeftMs / PLAY_MS}
          />
        )}
        {phase === 'result' && (
          <div className="h-4 sm:h-6" aria-hidden />
        )}

        <div className="mt-4 mb-2 w-full max-w-3xl text-center">
          {phase === 'memory' && (
            <div className="space-y-4 text-2xl font-medium leading-snug text-stone-700 sm:space-y-5 sm:text-3xl md:text-4xl">
              <p>
                Study <span className="font-extrabold text-stone-900">{targetTemplate.name}</span>.
                When time is up, rebuild the same look from memory.
              </p>
              <p className="text-xl font-semibold text-stone-600 sm:text-2xl md:text-3xl">
                Watch: <span className="text-stone-900">eyes</span>,{' '}
                <span className="text-stone-900">cheeks</span>,{' '}
                <span className="text-stone-900">collar</span>,{' '}
                <span className="text-stone-900">headwear</span>,{' '}
                <span className="text-stone-900">sparkles</span>.
              </p>
            </div>
          )}
          {phase === 'play' && (
            <div className="space-y-4 text-2xl font-medium leading-snug text-stone-700 sm:space-y-5 sm:text-3xl md:text-4xl">
              <p>
                Tap the bar below → pick a style for each category → match what you memorized.
              </p>
              <p className="text-xl font-bold text-stone-800 sm:text-2xl md:text-3xl">
                <span className="text-sage">20 points</span> per correct category ·{' '}
                <span className="text-stone-900">100</span> max
              </p>
            </div>
          )}
          {phase === 'result' && (
            <p className="text-2xl font-semibold leading-snug text-stone-700 sm:text-3xl md:text-4xl">
              We compare your picks to the template. Higher score = more matches.
            </p>
          )}
        </div>

        <div className="relative mt-2 flex flex-1 flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {phase === 'memory' && (
              <motion.div
                key="mem"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col items-center"
              >
                <KittenCanvas look={memoryLook} />
              </motion.div>
            )}
            {phase === 'play' && (
              <motion.div
                key="play"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 280, damping: 30 }}
                className="flex flex-col items-center"
              >
                <KittenCanvas look={currentKitten} />
              </motion.div>
            )}
            {phase === 'result' && (
              <motion.div
                key="res"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center gap-8"
              >
                <KittenCanvas
                  look={currentKitten}
                  expressionTier={resultTier}
                />
                <ResultScreen score={finalScore} onPlayAgain={startRound} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {phase === 'play' && (
          <div className="mt-auto w-full pt-8">
            <BeautyBar
              activeCategory={drawerCategory}
              onOpenCategory={(c) => setDrawerCategory(c)}
            />
          </div>
        )}

        <ProductDrawer
          open={phase === 'play' && drawerCategory !== null}
          category={drawerCategory}
          definition={categoryDef}
          selectedId={selectedInDrawer}
          onSelect={onSelectOption}
          onClose={() => setDrawerCategory(null)}
        />
      </div>
    </div>
  )
}
