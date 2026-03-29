/**
 * KittenCanvas — layered SVG kitten.
 *
 * Paint order (bottom → top):
 * 1. Neck / chest “makeup canvas” (large circle) + subtle inner zone for readability
 * 2. Head + ears
 * 3. Eyes, nose, mouth
 * 4. Cheek makeup (blush / stamps) — clearly on the face
 * 5. Collar — anchored on the chest canvas so options read at a glance
 * 6. Headwear, fur sparkles, result props
 *
 * Reference colors: `public/kitten-style-reference.png`
 */

import { motion, type Variants } from 'framer-motion'
import type { CurrentKitten } from '../types'
import type { ResultTier } from '../lib/resultTier'

const spring = { type: 'spring' as const, stiffness: 380, damping: 28 }

const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.88, y: 8 },
  show: { opacity: 1, scale: 1, y: 0, transition: spring },
}

type KittenCanvasProps = {
  look: CurrentKitten
  expressionTier?: ResultTier
  className?: string
}

function eyeFill(eyes: string | null) {
  if (eyes === 'emerald-green') return '#3d7d6e'
  if (eyes === 'ocean-blue') return '#4a76ac'
  if (eyes === 'golden-honey') return '#c9a54a'
  return '#4a76ac'
}

export function KittenCanvas({
  look,
  expressionTier,
  className = '',
}: KittenCanvasProps) {
  const fill = eyeFill(look.eyes)
  const confused =
    expressionTier === 'confused' ? 'rotate(-4 100 132)' : undefined
  const grumpy = expressionTier === 'grumpy'
  const superstar = expressionTier === 'superstar'

  const body = '#f9f8f5'
  const earOuter = '#e5e2db'
  const innerEar = '#e8c4c8'
  const lineSoft = '#6b6b68'
  const blush = '#ebcbcb'
  const nosePink = '#f1a7a7'

  /* Chest “stage” — collar + sparkles anchor here */
  const chestCx = 100
  const chestCy = 172
  const chestR = 54

  return (
    <div
      className={`relative mx-auto flex w-full max-w-[min(100%,280px)] justify-center ${className}`}
    >
      <svg
        viewBox="0 0 200 248"
        className="h-auto w-full drop-shadow-[0_10px_28px_rgba(75,65,55,0.1)]"
        role="img"
        aria-label="Kitten makeover preview"
      >
        <title>Kitten</title>

        <defs>
          <filter id="softLift" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="4"
              stdDeviation="3"
              floodColor="#000"
              floodOpacity="0.06"
            />
          </filter>
        </defs>

        <g id="kitten-base" transform={confused}>
          {/* —— Layer 1: neck & chest makeup canvas (behind head) —— */}
          <g id="layer-neck-canvas" filter="url(#softLift)">
            <circle cx={chestCx} cy={chestCy} r={chestR} fill={body} />
            {/* Subtle inner band: guides the eye to collar / chest effects */}
            <ellipse
              cx={chestCx}
              cy={chestCy - 6}
              rx="46"
              ry="34"
              fill="#f3f1ec"
              opacity="0.92"
            />
            <ellipse
              cx={chestCx}
              cy={chestCy + 4}
              rx="40"
              ry="22"
              fill="#ebe8e2"
              opacity="0.55"
            />
          </g>

          {/* —— Layer 2: head + ears —— */}
          <g id="layer-head" filter="url(#softLift)">
            <circle cx="100" cy="100" r="50" fill={body} />
          </g>

          <g
            transform={grumpy ? 'translate(0,2)' : undefined}
            id="layer-ears"
          >
            <path
              d="M 58 88 L 52 44 L 82 72 Z"
              fill={earOuter}
            />
            <path
              d="M 142 88 L 148 44 L 118 72 Z"
              fill={earOuter}
            />
            <path
              d="M 62 76 L 58 54 L 74 66 Z"
              fill={innerEar}
              opacity="0.95"
            />
            <path
              d="M 138 76 L 142 54 L 126 66 Z"
              fill={innerEar}
              opacity="0.95"
            />
            {grumpy && (
              <>
                <path d="M 54 82 L 46 62 L 68 72 Z" fill={earOuter} />
                <path d="M 146 82 L 154 62 L 132 72 Z" fill={earOuter} />
              </>
            )}
          </g>

          {/* —— Layer 3: eyes (circles) + nose + mouth —— */}
          <g id="layer-face">
            <circle cx="78" cy="98" r="14" fill={fill} />
            <circle cx="122" cy="98" r="14" fill={fill} />
            <circle cx="83" cy="93" r="4" fill="#fff" opacity="0.95" />
            <circle cx="127" cy="93" r="4" fill="#fff" opacity="0.95" />

            <path
              d="M 100 118 L 97 122 L 100 126 L 103 122 Z"
              fill={nosePink}
            />

            {grumpy ? (
              <path
                d="M 92 128 Q 100 124 108 128"
                fill="none"
                stroke={lineSoft}
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            ) : expressionTier === 'happy' || expressionTier === 'superstar' ? (
              <path
                d="M 92 126 Q 96 130 100 128 Q 104 130 108 126"
                fill="none"
                stroke={lineSoft}
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M 94 126 L 98 128 L 100 127 L 102 128 L 106 126"
                fill="none"
                stroke={lineSoft}
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </g>

          {/* —— Layer 4: cheek makeup (on face, above base fur) —— */}
          {look.cheeks === 'soft-peach' && (
            <motion.g variants={popIn} initial="hidden" animate="show" id="layer-cheeks-blush">
              <ellipse
                cx="58"
                cy="108"
                rx="22"
                ry="14"
                fill={blush}
                opacity="0.75"
              />
              <ellipse
                cx="142"
                cy="108"
                rx="22"
                ry="14"
                fill={blush}
                opacity="0.75"
              />
            </motion.g>
          )}
          {look.cheeks === 'heart-stamps' && (
            <motion.g variants={popIn} initial="hidden" animate="show" id="layer-cheeks-hearts">
              <path
                d="M 50 112c-4-5-11-5-11 2 0 6 11 12 11 12s11-6 11-12c0-7-7-7-11-2z"
                fill="#d4a5a5"
                opacity="0.92"
              />
              <path
                d="M 150 112c-4-5-11-5-11 2 0 6 11 12 11 12s11-6 11-12c0-7-7-7-11-2z"
                fill="#d4a5a5"
                opacity="0.92"
              />
            </motion.g>
          )}

          {expressionTier === 'happy' && (
            <g id="layer-happy-eyes">
              <path
                d="M 70 102 Q 78 106 86 102"
                fill="none"
                stroke={lineSoft}
                strokeWidth="1.15"
                strokeLinecap="round"
              />
              <path
                d="M 114 102 Q 122 106 130 102"
                fill="none"
                stroke={lineSoft}
                strokeWidth="1.15"
                strokeLinecap="round"
              />
            </g>
          )}

          {superstar && (
            <g id="layer-sunglasses">
              <rect
                x="56"
                y="86"
                width="36"
                height="20"
                rx="5"
                fill="#2f2f2f"
                opacity="0.9"
              />
              <rect
                x="108"
                y="86"
                width="36"
                height="20"
                rx="5"
                fill="#2f2f2f"
                opacity="0.9"
              />
              <rect x="92" y="93" width="16" height="4" rx="1" fill="#2f2f2f" opacity="0.9" />
            </g>
          )}
        </g>

        {/* —— Layer 5: collar — pinned to chest canvas (not the face) —— */}
        {look.collar === 'silk-bowtie' && (
          <motion.g
            variants={popIn}
            initial="hidden"
            animate="show"
            id="layer-collar-bow"
          >
            <path
              d={`M ${chestCx} ${chestCy - 18} L ${chestCx - 18} ${chestCy - 2} L ${chestCx} ${chestCy + 14} L ${chestCx + 18} ${chestCy - 2} Z`}
              fill="#d4a5a5"
            />
            <path
              d={`M ${chestCx} ${chestCy - 18} L ${chestCx} ${chestCy + 14}`}
              stroke="#c48989"
              strokeWidth="1.2"
            />
          </motion.g>
        )}
        {look.collar === 'pearl-necklace' && (
          <motion.g
            variants={popIn}
            initial="hidden"
            animate="show"
            id="layer-collar-pearls"
          >
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const t = (i / 5) * Math.PI * 0.95 + Math.PI * 0.52
              const cx = chestCx + Math.cos(t) * 38
              const cy = chestCy - 14 + Math.sin(t) * 10
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r="4.2"
                  fill="#f7f2ea"
                  stroke="#e0d8ce"
                  strokeWidth="0.6"
                />
              )
            })}
          </motion.g>
        )}
        {look.collar === 'golden-bell' && (
          <motion.g
            variants={popIn}
            initial="hidden"
            animate="show"
            id="layer-collar-bell"
          >
            <path
              d={`M ${chestCx - 10} ${chestCy - 22} L ${chestCx + 10} ${chestCy - 22} L ${chestCx + 8} ${chestCy - 4} L ${chestCx - 8} ${chestCy - 4} Z`}
              fill="#e8c547"
            />
            <ellipse
              cx={chestCx}
              cy={chestCy - 6}
              rx="9"
              ry="11"
              fill="#f0d56a"
              stroke="#c9a227"
              strokeWidth="0.8"
            />
            <circle cx={chestCx} cy={chestCy + 4} r="2.2" fill="#b8860b" />
          </motion.g>
        )}

        {/* Headwear */}
        {look.headwear === 'french-beret' && (
          <motion.g variants={popIn} initial="hidden" animate="show">
            <ellipse cx="100" cy="54" rx="42" ry="14" fill="#9caf9a" />
            <ellipse cx="100" cy="58" rx="32" ry="10" fill="#8a9d86" />
          </motion.g>
        )}
        {look.headwear === 'flower-crown' && (
          <motion.g variants={popIn} initial="hidden" animate="show">
            {[0, 1, 2, 3, 4].map((i) => (
              <circle
                key={i}
                cx={68 + i * 16}
                cy={56 + (i % 2) * 3}
                r="6.5"
                fill="#e8b4b4"
              />
            ))}
          </motion.g>
        )}
        {look.headwear === 'tiny-tiara' && (
          <motion.g variants={popIn} initial="hidden" animate="show">
            <path
              d="M 70 62 L78 48 L88 58 L100 44 L112 58 L122 48 L130 62 Z"
              fill="#f0e6a8"
            />
          </motion.g>
        )}

        {/* Fur sparkles — some on face, some on chest canvas */}
        {look.furSparkles === 'subtle-stars' && (
          <motion.g variants={popIn} initial="hidden" animate="show">
            <path
              d="M 40 92 L42 96 L46 96 L43 99 L44 103 L40 101 L36 103 L37 99 L34 96 L38 96 Z"
              fill="#c5d1c2"
              opacity="0.9"
            />
            <path
              d="M 160 108 L162 112 L166 112 L163 115 L164 119 L160 117 L156 119 L157 115 L154 112 L158 112 Z"
              fill="#c5d1c2"
              opacity="0.88"
            />
            <path
              d={`M ${chestCx - 28} ${chestCy + 8} L${chestCx - 26} ${chestCy + 12} L${chestCx - 22} ${chestCy + 12} L${chestCx - 25} ${chestCy + 15} L${chestCx - 24} ${chestCy + 19} L${chestCx - 28} ${chestCy + 17} L${chestCx - 32} ${chestCy + 19} L${chestCx - 31} ${chestCy + 15} L${chestCx - 34} ${chestCy + 12} L${chestCx - 30} ${chestCy + 12} Z`}
              fill="#c5d1c2"
              opacity="0.85"
            />
            <path
              d={`M ${chestCx + 24} ${chestCy + 18} L${chestCx + 26} ${chestCy + 22} L${chestCx + 30} ${chestCy + 22} L${chestCx + 27} ${chestCy + 25} L${chestCx + 28} ${chestCy + 29} L${chestCx + 24} ${chestCy + 27} L${chestCx + 20} ${chestCy + 29} L${chestCx + 21} ${chestCy + 25} L${chestCx + 18} ${chestCy + 22} L${chestCx + 22} ${chestCy + 22} Z`}
              fill="#c5d1c2"
              opacity="0.85"
            />
          </motion.g>
        )}
        {look.furSparkles === 'diamond-dust' && (
          <motion.g variants={popIn} initial="hidden" animate="show">
            {[
              [48, 84],
              [152, 90],
              [100, 64],
              [chestCx - 18, chestCy + 2],
              [chestCx + 20, chestCy - 4],
              [chestCx, chestCy + 22],
              [72, 124],
              [128, 128],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="1.8" fill="#e8e0f0" opacity="0.92" />
            ))}
          </motion.g>
        )}

        {expressionTier === 'happy' && (
          <motion.path
            d={`M ${chestCx - 38} ${chestCy + 42} Q ${chestCx} ${chestCy + 28} ${chestCx + 38} ${chestCy + 42}`}
            fill="none"
            stroke="#d9d6d2"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5 }}
          />
        )}
      </svg>
    </div>
  )
}
