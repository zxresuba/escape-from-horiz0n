'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function LoreReveal() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center']
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1])
  const x = useTransform(scrollYProgress, [0, 1], ['-50px', '0px'])

  return (
    <section 
      ref={ref} 
      className="min-h-screen flex items-center justify-center py-20 px-4 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(10,10,15,0.85), rgba(10,10,15,0.85)), url(/images/Lore.png)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <motion.div 
        style={{ opacity, x }}
        className="max-w-2xl relative z-10"
      >
        <div className="border-l-2 border-emergency/50 pl-6 mb-8">
          <p className="text-xs text-emergency/60 tracking-[0.3em] font-mono mb-2">
            // ЗАПИСЬ #247
          </p>
          <p className="text-xs text-static/40 tracking-[0.2em] font-mono">
            ДАТА: [ПОВРЕЖДЕНО] :: ЛОКАЦИЯ: СЕКТОР 7-G
          </p>
        </div>

        <h2 className="text-3xl md:text-5xl font-display font-bold mb-8 
                       bg-gradient-to-r from-white to-static bg-clip-text text-transparent">
          СТАНЦИЯ ЖИВА
        </h2>

        <div className="space-y-6 text-static/80 leading-relaxed">
          <p className="font-mono">
            <span className="text-emergency">›</span> Горизонт был величайшим достижением человечества. 
            Самоподдерживающийся город среди звёзд. Более 50 000 душ называли его домом.
          </p>
          <p className="font-mono">
            <span className="text-emergency">›</span> Это было до сигнала. До тишины. 
            До того, как крики начали эхом разноситься по коридорам.
          </p>
          <p className="font-mono">
            <span className="text-emergency">›</span> Ты просыпаешься в технической шахте. 
            Свет мерцает. Что-то охотится во тьме. 
            А спасательные капсулы в 47 уровнях отсюда.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {['ВЫЖИВИ', 'АДАПТИРУЙСЯ', 'БЕГИ'].map((word, i) => (
            <motion.div
              key={word}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="border border-hull p-4 text-center font-display text-sm tracking-wider
                         hover:border-emergency/50 transition-colors duration-500"
            >
              {word}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}