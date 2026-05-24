import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'

const COLLECTIONS = [
  { title: 'Skincare', subtitle: '01 / Glow daily', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=900&auto=format&fit=crop&q=85' },
  { title: 'Makeup', subtitle: '02 / Express yourself', image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=900&auto=format&fit=crop&q=85' },
  { title: 'Body Care', subtitle: '03 / Head to toe', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900&auto=format&fit=crop&q=85' }
]

const BESTSELLERS = [
  { name: 'Glow Drops Serum', price: '₹1,499', tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&auto=format&fit=crop&q=85' },
  { name: 'Velvet Matte Lipstick', price: '₹899', tag: 'New', image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&auto=format&fit=crop&q=85' },
  { name: 'Hydra Boost Cream', price: '₹1,299', tag: 'Top Rated', image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&auto=format&fit=crop&q=85' },
  { name: 'Rose Gold Highlighter', price: '₹799', tag: 'Limited', image: 'https://images.unsplash.com/photo-1599733589046-8c655ebabbeb?w=600&auto=format&fit=crop&q=85' }
]

const REVIEWS = [
  { name: 'Priya S.', city: 'Mumbai', text: 'My skin has never looked better. The serum is pure magic.', rating: 5 },
  { name: 'Aanya K.', city: 'Delhi', text: 'Finally, a brand that gets clean beauty right. Obsessed!', rating: 5 },
  { name: 'Riya M.', city: 'Bangalore', text: 'The lip tint is everything. Long-lasting and so pigmented.', rating: 5 }
]

export default function HomePage() {
  return (
    <div className="bg-[#f5efe6] text-[#2a1f17]">
      <Navbar />
      <HeroSection />

      {/* ===== STATS ===== */}
      <section className="border-y border-[#d4a373]/20 grid grid-cols-2 lg:grid-cols-4 bg-[#f5efe6]">
        {[
          ['25K+', 'Happy Customers'],
          ['50+', 'Premium Products'],
          ['4.9★', 'Avg Rating'],
          ['100%', 'Cruelty Free']
        ].map(([value, label], i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="px-6 py-12 text-center border-r border-[#d4a373]/20 last:border-r-0"
          >
            <div className="font-serif text-4xl lg:text-5xl text-[#2a1f17] mb-2">{value}</div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#8b6f47] font-mono">{label}</div>
          </motion.div>
        ))}
      </section>

      {/* ===== COLLECTIONS ===== */}
      <section className="px-5 lg:px-12 py-20 lg:py-32">
        <div className="max-w-[1600px] mx-auto">
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-px bg-[#d4a373]" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#8b6f47] font-mono">
                Shop by category
              </span>
            </div>
            <h2 className="font-serif text-5xl lg:text-7xl tracking-tight text-[#2a1f17] leading-[0.95]">
              Curated <span className="italic text-[#8b6f47]">collections.</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-4 lg:gap-6">
            {COLLECTIONS.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: i * 0.15, duration: 0.7 }}
                className="relative overflow-hidden group h-[400px] lg:h-[550px] cursor-pointer"
              >
                <img
                  src={c.image}
                  alt={c.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-1000"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2a1f17]/80 via-[#2a1f17]/20 to-transparent" />
                <div className="absolute top-6 left-6 right-6 flex items-start justify-between">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#f5efe6] font-mono">
                    {c.subtitle}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  <h3 className="font-serif text-4xl lg:text-5xl text-[#f5efe6] mb-3 group-hover:-translate-y-1 transition-transform duration-500">
                    {c.title}
                  </h3>
                  <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-[#f5efe6]/90 font-mono">
                    <span>Explore</span>
                    <div className="w-0 group-hover:w-8 h-px bg-[#d4a373] transition-all duration-500" />
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">→</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BESTSELLERS ===== */}
      <section className="px-5 lg:px-12 py-20 lg:py-32 bg-[#ede4d3]">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-px bg-[#d4a373]" />
                <span className="text-[10px] uppercase tracking-[0.4em] text-[#8b6f47] font-mono">
                  Most loved
                </span>
              </div>
              <h2 className="font-serif text-5xl lg:text-7xl tracking-tight text-[#2a1f17] leading-[0.95]">
                Bestsellers <span className="italic text-[#8b6f47]">edit.</span>
              </h2>
            </div>
            <button className="text-xs uppercase tracking-[0.25em] text-[#2a1f17] border border-[#2a1f17]/30 hover:bg-[#2a1f17] hover:text-[#f5efe6] px-7 py-4 transition-all">
              View All →
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {BESTSELLERS.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#f5efe6] mb-4">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-[#2a1f17] text-[#f5efe6] px-2.5 py-1 text-[9px] uppercase tracking-[0.25em] font-mono">
                    {p.tag}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <button className="w-full bg-[#f5efe6]/95 text-[#2a1f17] py-3 text-[10px] uppercase tracking-[0.25em] backdrop-blur-md">
                      Quick Add +
                    </button>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm lg:text-base text-[#2a1f17] mb-1">{p.name}</h3>
                  <p className="font-serif text-lg text-[#8b6f47]">{p.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STORY SECTION ===== */}
      <section className="px-5 lg:px-12 py-24 lg:py-40 bg-[#2a1f17] text-[#f5efe6] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#d4a373]/10 blur-[120px]" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-[10px] uppercase tracking-[0.4em] text-[#d4a373] mb-8 font-mono">
              Our promise
            </div>
            <h2 className="font-serif text-3xl lg:text-6xl leading-[1.15] mb-12">
              <span className="italic text-[#d4a373]">"</span>
              Clean ingredients, honest formulations.<br className="hidden lg:block" />
              Made for every skin, every story.
              <span className="italic text-[#d4a373]">"</span>
            </h2>
            <div className="flex items-center justify-center gap-4 text-[10px] uppercase tracking-[0.3em] text-[#d4a373] font-mono">
              <div className="w-10 h-px bg-[#d4a373]/40" />
              <span>Aura Cosmetics · Est. 2024</span>
              <div className="w-10 h-px bg-[#d4a373]/40" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <section className="px-5 lg:px-12 py-20 lg:py-32">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-10 h-px bg-[#d4a373]" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#8b6f47] font-mono">
                Real reviews
              </span>
              <div className="w-10 h-px bg-[#d4a373]" />
            </div>
            <h2 className="font-serif text-5xl lg:text-7xl tracking-tight text-[#2a1f17]">
              Loved by <span className="italic text-[#8b6f47]">thousands.</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
            {REVIEWS.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="bg-[#ede4d3] p-8 lg:p-10 relative"
              >
                <div className="text-[#d4a373] mb-4">{'★'.repeat(r.rating)}</div>
                <p className="font-serif text-xl lg:text-2xl text-[#2a1f17] leading-relaxed mb-8 italic">
                  "{r.text}"
                </p>
                <div className="flex items-center gap-3 pt-6 border-t border-[#d4a373]/20">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4a373] to-[#8b6f47] flex items-center justify-center text-[#f5efe6] font-serif">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm text-[#2a1f17]">{r.name}</div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#8b6f47] font-mono">
                      {r.city}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEWSLETTER ===== */}
      <section className="px-5 lg:px-12 py-20 lg:py-28">
        <div className="max-w-5xl mx-auto border border-[#d4a373]/30 p-10 lg:p-16 text-center bg-gradient-to-br from-[#ede4d3] to-[#f5efe6] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-[300px] h-[300px] rounded-full bg-[#d4a373]/20 blur-[80px]" />
          <div className="relative z-10">
            <div className="text-[10px] uppercase tracking-[0.4em] text-[#8b6f47] font-mono mb-4">
              Join the aura family
            </div>
            <h2 className="font-serif text-4xl lg:text-6xl text-[#2a1f17] mb-4 leading-[0.95]">
              Get 15% off your<br />
              <span className="italic text-[#8b6f47]">first order.</span>
            </h2>
            <p className="text-[#4a3526] mb-8 max-w-md mx-auto">
              Plus exclusive access to new launches, beauty tips, and members-only sales.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-[#f5efe6] border border-[#d4a373]/30 px-5 py-4 text-[#2a1f17] placeholder:text-[#8b6f47]/60 outline-none focus:border-[#d4a373] transition-colors text-sm"
              />
              <button
                type="submit"
                className="bg-[#2a1f17] text-[#f5efe6] px-8 py-4 text-xs uppercase tracking-[0.25em] hover:bg-[#d4a373] transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-[#d4a373]/20 bg-[#f5efe6] px-5 lg:px-12 py-12 lg:py-16">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4a373] to-[#8b6f47] flex items-center justify-center text-[#f5efe6] font-serif text-lg italic">
                  A
                </div>
                <div>
                  <div className="font-serif text-2xl text-[#2a1f17]">Aura Cosmetics</div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[#8b6f47] font-mono">
                    Beauty in motion
                  </div>
                </div>
              </div>
              <p className="text-[#4a3526] text-sm leading-relaxed max-w-sm">
                Clean, conscious beauty made in India. Crafted with love, formulated with science.
              </p>
            </div>

            {[
              { title: 'Shop', links: ['Skincare', 'Makeup', 'Body Care', 'Gift Sets'] },
              { title: 'Support', links: ['Contact Us', 'Shipping', 'Returns', 'Track Order'] },
              { title: 'Brand', links: ['Our Story', 'Ingredients', 'Sustainability', 'Press'] }
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#8b6f47] font-mono mb-5">
                  {col.title}
                </h4>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm text-[#2a1f17] hover:text-[#d4a373] transition-colors">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-[#d4a373]/20 mt-12 pt-6 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs">
            <div className="text-[#8b6f47] font-mono">
              © 2026 Aura Cosmetics. Made with ✦ in India.
            </div>
            <div className="flex gap-6 text-[#4a3526]">
              <a href="#" className="hover:text-[#d4a373] transition">Instagram</a>
              <a href="#" className="hover:text-[#d4a373] transition">YouTube</a>
              <a href="#" className="hover:text-[#d4a373] transition">TikTok</a>
              <a href="#" className="hover:text-[#d4a373] transition">Privacy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
