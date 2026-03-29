import { AnimatePresence, motion } from 'framer-motion'
import type { CategoryDef, CategoryId } from '../types'

type ProductDrawerProps = {
  open: boolean
  category: CategoryId | null
  definition: CategoryDef | undefined
  selectedId: string | null
  onSelect: (categoryId: CategoryId, optionId: string) => void
  onClose: () => void
}

export function ProductDrawer({
  open,
  category,
  definition,
  selectedId,
  onSelect,
  onClose,
}: ProductDrawerProps) {
  return (
    <AnimatePresence>
      {open && definition && category && (
        <>
          <motion.button
            type="button"
            aria-label="Close options"
            className="fixed inset-0 z-40 bg-stone-900/20 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-2xl rounded-t-[2rem] border-2 border-stone-200/80 bg-white px-5 pb-10 pt-6 shadow-xl sm:px-8"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          >
            <div className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-stone-200" />
            <p className="mb-2 text-center text-xl font-bold text-stone-500 sm:text-2xl md:text-3xl">
              Pick one for this category
            </p>
            <h2
              id="drawer-title"
              className="mb-6 text-center text-4xl font-black tracking-tight text-stone-900 sm:text-5xl md:text-6xl"
            >
              {definition.label}
            </h2>
            <ul className="flex flex-col gap-4">
              {definition.options.map((opt) => {
                const active = selectedId === opt.id
                return (
                  <li key={opt.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelect(category, opt.id)
                        onClose()
                      }}
                      className={[
                        'w-full rounded-2xl border-2 px-6 py-5 text-left text-2xl font-bold transition-colors sm:py-6 sm:text-3xl md:text-4xl',
                        active
                          ? 'border-sage bg-sage-muted/40 text-stone-900'
                          : 'border-stone-200 bg-cream text-stone-800 hover:border-sage/60',
                      ].join(' ')}
                    >
                      {opt.label}
                    </button>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
