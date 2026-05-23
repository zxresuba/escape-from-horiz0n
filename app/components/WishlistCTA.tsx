'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function WishlistCTA() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Здесь можно интегрировать сервис рассылки
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4
                        bg-gradient-to-t from-void via-hull/5 to-void">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl w-full text-center"
      >
        {/* Station schematic */}
        <div className="mb-12 opacity-30">
          <svg viewBox="0 0 200 200" className="w-32 h-32 mx-auto">
            <circle cx="100" cy="100" r="90" fill="none" stroke="#ff1a1a" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="60" fill="none" stroke="#ff1a1a" strokeWidth="0.3" />
            <circle cx="100" cy="100" r="30" fill="none" stroke="#ff1a1a" strokeWidth="0.5" />
            <line x1="100" y1="10" x2="100" y2="190" stroke="#ff1a1a" strokeWidth="0.2" />
            <line x1="10" y1="100" x2="190" y2="100" stroke="#ff1a1a" strokeWidth="0.2" />
          </svg>
        </div>

        <h2 className="text-3xl md:text-6xl font-display font-black mb-6
                       bg-gradient-to-r from-emergency via-white to-emergency 
                       bg-clip-text text-transparent">
          ПОКИНЬ Г0РИЗ0НТ
        </h2>
        
        <p className="text-lg md:text-xl font-mono text-static/60 mb-8 italic">
          Хотя бы попытайся.
        </p>

        {/* Email form */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col md:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ВВЕДИ ID ЧЛЕНА ЭКИПАЖА (EMAIL)"
              className="flex-1 bg-transparent border-2 border-hull px-4 py-3 
                         font-mono text-sm text-static placeholder-static/30
                         focus:border-emergency focus:outline-none transition-colors"
              required
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-emergency text-void font-display font-bold px-8 py-3 
                         tracking-wider text-sm hover:bg-emergency/80 transition-colors"
            >
              {submitted ? '[ ПРИНЯТО ]' : '[ ПРИСОЕДИНИТЬСЯ ]'}
            </motion.button>
          </div>
        </form>

        {/* Social proof */}
        <div className="mt-12 flex justify-center gap-8">
          {[
            { label: 'STEAM', status: 'СКОРО' },
            { label: 'DISCORD', status: 'ВСТУПИТЬ' },
            { label: 'TWITTER', status: 'ЧИТАТЬ' },
          ].map((platform) => (
            <a
              key={platform.label}
              href="#"
              className="group flex flex-col items-center gap-1"
            >
              <span className="font-display text-xs tracking-wider text-static/40 
                               group-hover:text-emergency transition-colors">
                {platform.label}
              </span>
              <span className="font-mono text-[10px] text-static/20 
                               group-hover:text-static/60 transition-colors">
                [{platform.status}]
              </span>
            </a>
          ))}
        </div>

        {/* Footer text */}
        <div className="mt-16 pt-8 border-t border-hull/30">
          <p className="text-[10px] font-mono text-static/20 tracking-wider">
            СТАНЦИЯ Г0РИЗ0НТ // СЕКТОР ОМЕГА // ПРОТОКОЛ СВЯЗИ v.7.7.7
          </p>
          <p className="text-[10px] font-mono text-static/20 mt-2">
            © 2026 ПОБЕГ ИЗ ГОРИЗОНТА. ВСЕ ПРАВА ЗАЩИЩЕНЫ. 
            <br />
            НИ ОДИН СИГНАЛ НЕ БЕЗОПАСЕН. ПОБЕГ НЕ ГАРАНТИРОВАН.
          </p>
        </div>
      </motion.div>
    </section>
  )
}