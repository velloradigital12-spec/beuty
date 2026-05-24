import { useEffect, useState } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [cartCount] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#f5efe6]/90 backdrop-blur-2xl border-b border-[#d4a373]/20 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="px-6 lg:px-12 flex items-center justify-between max-w-[1600px] mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#d4a373] to-[#8b6f47] flex items-center justify-center text-[#f5efe6] font-serif text-lg italic shadow-lg shadow-[#d4a373]/30">
            A
          </div>
          <div>
            <div className="font-serif text-xl lg:text-2xl text-[#2a1f17] tracking-tight">Aura</div>
            <div className="text-[9px] uppercase tracking-[0.35em] text-[#8b6f47] -mt-0.5 font-mono">
              Cosmetics
            </div>
          </div>
        </div>

        {/* Center menu */}
        <div className="hidden lg:flex items-center gap-10">
          {['Skincare', 'Makeup', 'Body', 'Bestsellers', 'Journal'].map((item) => (
            <a
              key={item}
              href="#"
              className="text-xs uppercase tracking-[0.2em] text-[#4a3526] hover:text-[#d4a373] transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#d4a373] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-5">
          <button className="hidden md:block text-xs uppercase tracking-[0.2em] text-[#4a3526] hover:text-[#d4a373] transition-colors">
            Account
          </button>
          <button className="text-[#4a3526] hover:text-[#d4a373] transition" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
          <button className="group flex items-center gap-2 bg-[#2a1f17] text-[#f5efe6] px-5 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-[#d4a373] transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="font-mono">({cartCount})</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
