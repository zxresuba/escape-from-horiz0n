'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  })
  
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      ref={ref}
      className="relative h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(rgba(10,10,15,0.65), rgba(10,10,15,0.65)), url(/images/Hero.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Текст */}
      <motion.div
        style={{ opacity }}
        className="relative z-20 text-center px-4"
      >
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        >
          <div className="text-xs text-emergency/70 tracking-[0.5em] mb-4 font-mono">
            [ ПЕРЕХВАЧЕННАЯ ПЕРЕДАЧА ]
          </div>

          <h1 className="text-5xl md:text-8xl font-display font-black tracking-wider mb-4 
                         bg-gradient-to-b from-white to-static bg-clip-text text-transparent
                         drop-shadow-[0_0_30px_rgba(255,26,26,0.3)]">
            ПОБЕГ ИЗ
            <br />
            <span className="text-6xl md:text-9xl bg-gradient-to-r from-emergency via-warning to-emergency 
                           bg-clip-text text-transparent animate-pulse">
              Г0РИЗ0НТА
            </span>
          </h1>

          <div className="flex flex-col items-center gap-2 mt-6">
            <p className="text-lg md:text-2xl font-mono text-static tracking-wider glitch-hover">
              Покинь Г0риз0нт.
            </p>
            <p className="text-sm md:text-lg font-mono text-static/50 italic">
              Хотя бы попытайся.
            </p>
          </div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-12 flex flex-col items-center gap-2"
          >
            <span className="text-xs font-mono text-static/50">
              ПРОКРУТИ ЧТОБЫ ПРИНЯТЬ СИГНАЛ
            </span>
            <div className="w-0.5 h-8 bg-gradient-to-b from-emergency to-transparent" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scanline */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emergency/5 to-transparent 
                      animate-scanline pointer-events-none z-30" />
    </section>
  )
}