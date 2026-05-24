import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'

// ============================================
// AURA COSMETICS HERO
// Maximum animation WOW factor
// ============================================

const PRODUCTS = [
  {
    id: 1,
    name: 'Radiance Serum',
    subtitle: 'Vitamin C + Hyaluronic Acid',
    code: 'AC—001',
    price: '₹1,899',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=85',
    color: '#d4a373',
    ingredients: ['Vitamin C', 'Hyaluronic Acid', 'Niacinamide']
  },
  {
    id: 2,
    name: 'Velvet Lip Tint',
    subtitle: 'Long-wear matte finish',
    code: 'AC—002',
    price: '₹999',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&auto=format&fit=crop&q=85',
    color: '#b8576b',
    ingredients: ['Shea Butter', 'Vitamin E', 'Jojoba Oil']
  },
  {
    id: 3,
    name: 'Hydra Glow Cream',
    subtitle: 'Daily moisture barrier',
    code: 'AC—003',
    price: '₹1,499',
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&auto=format&fit=crop&q=85',
    color: '#c9a878',
    ingredients: ['Squalane', 'Ceramides', 'Peptides']
  }
]

const ROTATING_WORDS = ['Radiance', 'Confidence', 'Beauty', 'Glow', 'You']

export default function HeroSection() {
  const [activeProduct, setActiveProduct] = useState(0)
  const [wordIndex, setWordIndex] = useState(0)
  const containerRef = useRef(null)

  // Mouse for 3D tilt
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [10, -10]), { stiffness: 100, damping: 20 })
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-10, 10]), { stiffness: 100, damping: 20 })

  const handleMouseMove = (e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left - rect.width / 2)
    mouseY.set(e.clientY - rect.top - rect.height / 2)
  }

  useEffect(() => {
    const productInterval = setInterval(() => {
      setActiveProduct((p) => (p + 1) % PRODUCTS.length)
    }, 5000)
    const wordInterval = setInterval(() => {
      setWordIndex((w) => (w + 1) % ROTATING_WORDS.length)
    }, 2200)
    return () => {
      clearInterval(productInterval)
      clearInterval(wordInterval)
    }
  }, [])

  const current = PRODUCTS[activeProduct]

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#f5efe6] pt-24 lg:pt-28">

      {/* ===== ANIMATED BLOB BACKGROUND ===== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 60, 0],
            y: [0, 40, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 -left-32 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#d4a373]/40 to-[#b8895a]/20 blur-[100px] animate-blob"
        />
        <motion.div
          animate={{
            x: [0, -50, 0],
            y: [0, 60, 0],
            scale: [1, 0.9, 1]
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 -right-32 w-[700px] h-[700px] rounded-full bg-gradient-to-tl from-[#e6b88a]/30 to-[#f5deb3]/20 blur-[120px] animate-blob"
          style={{ animationDelay: '2s' }}
        />
        <motion.div
          animate={{
            x: [0, 30, -30, 0],
            y: [0, -30, 30, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 left-1/2 w-[400px] h-[400px] rounded-full bg-gradient-to-r from-[#c9a878]/20 to-[#d4a373]/10 blur-[80px]"
        />
      </div>

      {/* ===== FLOATING PARTICLES ===== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#d4a373] animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: '-10px',
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
              opacity: 0.3 + Math.random() * 0.5
            }}
          />
        ))}
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative z-10 min-h-[calc(100vh-6rem)] flex items-center px-6 lg:px-12"
      >
        <div className="max-w-[1600px] mx-auto w-full grid lg:grid-cols-12 gap-12 items-center">

          {/* === LEFT: Text content === */}
          <div className="lg:col-span-7">

            {/* Top tag */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-10 h-px bg-[#d4a373]" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#8b6f47] font-mono">
                New Drop · SS 2026 Edit
              </span>
              <div className="w-2 h-2 rounded-full bg-[#d4a373] animate-pulse" />
            </motion.div>

            {/* === MAIN HEADLINE with rotating word === */}
            <h1 className="font-serif text-[14vw] lg:text-[7.5vw] leading-[0.95] text-[#2a1f17] mb-8">
              <div className="overflow-hidden">
                <motion.div
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  Beauty
                </motion.div>
              </div>
              <div className="overflow-hidden flex items-baseline gap-3 lg:gap-5 flex-wrap">
                <motion.div
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="italic text-[#8b6f47]"
                >
                  in
                </motion.div>
                {/* Rotating word */}
                <div className="relative inline-block" style={{ minWidth: '5ch' }}>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={wordIndex}
                      initial={{ y: 50, opacity: 0, rotateX: -90 }}
                      animate={{ y: 0, opacity: 1, rotateX: 0 }}
                      exit={{ y: -50, opacity: 0, rotateX: 90 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-block italic text-transparent bg-clip-text bg-gradient-to-r from-[#d4a373] via-[#b8895a] to-[#8b6f47]"
                    >
                      {ROTATING_WORDS[wordIndex]}.
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="text-base lg:text-xl text-[#4a3526] font-light max-w-lg leading-relaxed mb-10"
            >
              Clean, conscious, India-made beauty. Crafted with botanical extracts,
              powered by science — designed to celebrate the skin you're in.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="flex flex-wrap items-center gap-4 mb-12"
            >
              <button className="group relative bg-[#2a1f17] text-[#f5efe6] px-9 py-4 text-xs uppercase tracking-[0.25em] overflow-hidden">
                <span className="relative z-10 flex items-center gap-3">
                  Shop the Edit
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path d="M1 8h14m0 0L8 1m7 7l-7 7" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-[#d4a373] -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              </button>
              <button className="group flex items-center gap-3 px-9 py-4 text-xs uppercase tracking-[0.25em] text-[#2a1f17] border border-[#2a1f17]/30 hover:bg-[#2a1f17] hover:text-[#f5efe6] transition-colors">
                <span className="w-2 h-2 rounded-full bg-[#d4a373] group-hover:bg-[#f5efe6] transition-colors" />
                Take Beauty Quiz
              </button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.6 }}
              className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[10px] uppercase tracking-[0.25em] text-[#8b6f47] font-mono"
            >
              <div className="flex items-center gap-2">
                <span className="text-[#d4a373]">✦</span>
                <span>Cruelty Free</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#d4a373]">✦</span>
                <span>Dermatologist Tested</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#d4a373]">✦</span>
                <span>Made in India</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#d4a373]">✦</span>
                <span>Vegan</span>
              </div>
            </motion.div>
          </div>

          {/* === RIGHT: 3D Tilt Product Showcase === */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="relative aspect-square max-w-[500px] mx-auto"
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
                perspective: 1000
              }}
            >
              {/* === Rotating outer ring === */}
              <div className="absolute inset-0 animate-spin-slow">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <defs>
                    <path
                      id="circle"
                      d="M 100, 100 m -90, 0 a 90,90 0 1,1 180,0 a 90,90 0 1,1 -180,0"
                    />
                  </defs>
                  <text className="text-[8px] tracking-[0.5em] uppercase fill-[#8b6f47] font-mono">
                    <textPath href="#circle">
                      AURA COSMETICS · BEAUTY IN MOTION · SS 2026 EDIT · AURA COSMETICS ·
                    </textPath>
                  </text>
                </svg>
              </div>

              {/* === Glowing background circle === */}
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-12 rounded-full animate-glow"
                style={{
                  background: `radial-gradient(circle, ${current.color}40 0%, transparent 70%)`
                }}
              />

              {/* === Inner decorative ring === */}
              <div className="absolute inset-16 rounded-full border border-[#d4a373]/30" />
              <div className="absolute inset-20 rounded-full border border-[#d4a373]/20" />

              {/* === PRODUCT IMAGE with reveal animation === */}
              <div className="absolute inset-24 rounded-full overflow-hidden bg-[#f5efe6] shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ scale: 0, opacity: 0, rotate: -90 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0, opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <img
                      src={current.image}
                      alt={current.name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* === Floating ingredient bubbles === */}
              {current.ingredients.map((ing, i) => {
                const angle = (i * 120 - 90) * (Math.PI / 180)
                const radius = 220
                const x = Math.cos(angle) * radius
                const y = Math.sin(angle) * radius
                return (
                  <motion.div
                    key={`${current.id}-${ing}`}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      x: x,
                      y: y
                    }}
                    transition={{
                      duration: 0.6,
                      delay: 0.3 + i * 0.15,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#f5efe6]/90 backdrop-blur-sm border border-[#d4a373]/30 px-3 py-1.5 rounded-full shadow-lg whitespace-nowrap hidden lg:block"
                  >
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#4a3526] font-mono">
                      ✦ {ing}
                    </span>
                  </motion.div>
                )
              })}

              {/* === Product info card (bottom-left floating) === */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -bottom-6 -left-6 lg:left-0 bg-[#2a1f17] text-[#f5efe6] p-5 max-w-[260px] shadow-2xl"
                style={{ transform: 'translateZ(50px)' }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="text-[10px] uppercase tracking-[0.3em] text-[#d4a373] font-mono mb-2">
                      {current.code}
                    </div>
                    <h3 className="font-serif text-2xl mb-1">{current.name}</h3>
                    <p className="text-[11px] text-[#f5efe6]/60 mb-4">{current.subtitle}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-xl">{current.price}</span>
                      <button className="text-[10px] uppercase tracking-[0.25em] text-[#d4a373] hover:text-[#f5efe6] transition">
                        Add +
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* === Star rating top-right === */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute -top-2 -right-2 lg:right-0 bg-[#f5efe6] border border-[#d4a373]/30 px-4 py-2 shadow-lg"
                style={{ transform: 'translateZ(30px)' }}
              >
                <div className="flex items-center gap-1.5">
                  <span className="text-[#d4a373] text-sm">★★★★★</span>
                  <span className="text-[10px] text-[#8b6f47] font-mono">4.9</span>
                </div>
              </motion.div>
            </motion.div>

            {/* === Product selector dots === */}
            <div className="flex items-center justify-center gap-3 mt-12">
              {PRODUCTS.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => setActiveProduct(i)}
                  className={`group flex items-center gap-2 transition-all ${
                    activeProduct === i ? 'opacity-100' : 'opacity-50 hover:opacity-80'
                  }`}
                >
                  <div
                    className={`rounded-full transition-all duration-500 ${
                      activeProduct === i ? 'w-12 h-2' : 'w-2 h-2'
                    }`}
                    style={{
                      background: activeProduct === i ? p.color : '#8b6f47'
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===== BOTTOM MARQUEE ===== */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-y border-[#d4a373]/20 bg-[#f5efe6]/50 backdrop-blur-md overflow-hidden">
        <div className="flex gap-12 whitespace-nowrap animate-marquee py-4">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-12 shrink-0">
              {['AURA COSMETICS', '✦', 'NEW DROP EVERY TUESDAY', '✦', 'CRUELTY FREE', '✦', 'MADE IN INDIA', '✦', 'FREE SHIPPING ₹999+', '✦', 'NATURAL INGREDIENTS', '✦'].map((item, i) => (
                <span key={i} className="text-[10px] uppercase tracking-[0.4em] text-[#8b6f47] font-mono shrink-0">
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
