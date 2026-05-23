'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function ThreatLevel() {
  const [threatLevel, setThreatLevel] = useState(67)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => {
      setThreatLevel(prev => {
        const change = Math.random() * 6 - 3
        return Math.min(100, Math.max(0, prev + change))
      })
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const getThreatStatus = (level: number) => {
    if (level > 75) return 'ЭВАКУАЦИЯ'
    if (level > 50) return 'ОСТОРОЖНО'
    return 'НОРМА'
  }

  const sectionStyle = {
    backgroundImage: `linear-gradient(rgba(10,10,15,0.9), rgba(10,10,15,0.9)), url(/images/Threat.png)`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  }

  if (!mounted) {
    return (
      <section className="min-h-screen flex items-center justify-center py-20 px-4 relative"
        style={sectionStyle}
      >
        <div className="max-w-2xl w-full relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 
                           bg-gradient-to-b from-white to-static bg-clip-text text-transparent">
              ОЦЕНКА УГРОЗЫ
            </h2>
            <p className="text-xs text-static/40 tracking-[0.3em] font-mono">
              [ МОНИТОРИНГ В РЕАЛЬНОМ ВРЕМЕНИ ]
            </p>
          </div>
          <div className="border-2 border-hull p-6">
            <div className="h-8 bg-hull flex items-center justify-center">
              <span className="font-mono text-xs text-static/40">ИНИЦИАЛИЗАЦИЯ...</span>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 relative"
      style={sectionStyle}
    >
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="max-w-2xl w-full relative z-10"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 
                         bg-gradient-to-b from-white to-static bg-clip-text text-transparent">
            ОЦЕНКА УГРОЗЫ
          </h2>
          <p className="text-xs text-static/40 tracking-[0.3em] font-mono">
            [ МОНИТОРИНГ В РЕАЛЬНОМ ВРЕМЕНИ ]
          </p>
        </div>

        <div className="border-2 border-hull p-6 relative overflow-hidden">
          <div className="flex justify-between items-end mb-4">
            <span className="font-mono text-xs text-static/60">БЕЗОПАСНО</span>
            <span className="font-mono text-xs text-static/60">КРИТИЧЕСКИ</span>
          </div>
          
          <div className="h-8 bg-hull relative overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-signal via-warning to-emergency"
              animate={{ width: `${threatLevel}%` }}
              transition={{ type: 'spring', stiffness: 50 }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-mono text-xs font-bold drop-shadow-lg">
                {threatLevel.toFixed(1)}% // {getThreatStatus(threatLevel)}
              </span>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            {[...Array(10)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  backgroundColor: i < threatLevel / 10 
                    ? ['#ff1a1a', '#ff6b1a', '#ff1a1a'] 
                    : '#2a2a35'
                }}
                transition={{ duration: 0.5 }}
                className="h-2 flex-1"
              />
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4">
          {[
            { label: 'СЕКТОР А', status: 'БЛОКИРОВАН', color: 'emergency' },
            { label: 'СЕКТОР Б', status: 'НЕСТАБИЛЕН', color: 'warning' },
            { label: 'СЕКТОР В', status: 'ПРОРЫВ', color: 'emergency' },
            { label: 'СЕКТОР Г', status: 'НЕИЗВЕСТНО', color: 'static' },
          ].map((sector) => (
            <motion.div
              key={sector.label}
              whileHover={{ scale: 1.02 }}
              className={`border p-3 font-mono text-xs
                ${sector.color === 'emergency' ? 'border-emergency/30' : ''}
                ${sector.color === 'warning' ? 'border-warning/30' : ''}
                ${sector.color === 'static' ? 'border-static/30' : ''}
              `}
            >
              <div className="text-static/40">{sector.label}</div>
              <div className={`mt-1
                ${sector.color === 'emergency' ? 'text-emergency' : ''}
                ${sector.color === 'warning' ? 'text-warning' : ''}
                ${sector.color === 'static' ? 'text-static' : ''}
              `}>
                [{sector.status}]
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}