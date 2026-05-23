'use client'

import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

const fragments = [
  "Помогите нам... они в стенах...",
  "Сигнал... он не с Земли...",
  "Не смотри на свет... НЕ СМОТРИ...",
  "47 уровней... всего 47 уровней до капсул...",
  "Оно носит их лица теперь...",
  "Горизонт не был построен... он был выращен...",
  "Ядро видит сны... не буди его..."
]

export default function SignalFragment() {
  const [currentFragment, setCurrentFragment] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [signalStrength, setSignalStrength] = useState(0)
  const [mounted, setMounted] = useState(false)
  const typingRef = useRef<NodeJS.Timeout | null>(null)
  const pauseRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    setMounted(true)
    setSignalStrength(Math.random() * 30 + 20)
  }, [])

  useEffect(() => {
    if (!mounted) return

    if (typingRef.current) clearInterval(typingRef.current)
    if (pauseRef.current) clearTimeout(pauseRef.current)

    const fragment = fragments[currentFragment]
    let index = 0

    typingRef.current = setInterval(() => {
      if (index <= fragment.length) {
        setDisplayText(fragment.slice(0, index))
        index++
      } else {
        if (typingRef.current) clearInterval(typingRef.current)
        pauseRef.current = setTimeout(() => {
          setDisplayText('')
          setCurrentFragment((prev) => (prev + 1) % fragments.length)
          setSignalStrength(Math.random() * 30 + 20)
        }, 3000)
      }
    }, 60)

    return () => {
      if (typingRef.current) clearInterval(typingRef.current)
      if (pauseRef.current) clearTimeout(pauseRef.current)
    }
  }, [currentFragment, mounted])

  const sectionStyle = {
    backgroundImage: `linear-gradient(rgba(10,10,15,0.9), rgba(10,10,15,0.9)), url(/images/Signal.png)`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  }

  if (!mounted) {
    return (
      <section className="min-h-screen flex items-center justify-center py-20 px-4 relative"
        style={sectionStyle}
      >
        <div className="max-w-2xl w-full text-center relative z-10">
          <div className="mb-12">
            <div className="text-xs text-emergency/60 tracking-[0.5em] font-mono mb-4">
              [ ПЕРЕХВАЧЕННЫЕ ПЕРЕДАЧИ ]
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold
                           bg-gradient-to-b from-white to-static bg-clip-text text-transparent">
              ФРАГМЕНТЫ ПРАВДЫ
            </h2>
          </div>
          <div className="border border-hull bg-void/50 backdrop-blur">
            <div className="flex justify-between items-center p-3 border-b border-hull/30">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emergency rounded-full animate-pulse" />
                <span className="font-mono text-[10px] text-static/40">
                  СИЛА СИГНАЛА: --.-%
                </span>
              </div>
              <span className="font-mono text-[10px] text-static/20">КАН: --</span>
            </div>
            <div className="min-h-[180px] flex items-center justify-center p-6">
              <p className="text-xl md:text-2xl font-mono text-static/40 leading-relaxed">
                <span className="text-emergency/70 mr-2">&gt;</span>
                ИНИЦИАЛИЗАЦИЯ СИГНАЛА...
                <span className="animate-pulse ml-1">|</span>
              </p>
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
      <div className="max-w-2xl w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mb-12"
        >
          <div className="text-xs text-emergency/60 tracking-[0.5em] font-mono mb-4">
            [ ПЕРЕХВАЧЕННЫЕ ПЕРЕДАЧИ ]
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold
                         bg-gradient-to-b from-white to-static bg-clip-text text-transparent">
            ФРАГМЕНТЫ ПРАВДЫ
          </h2>
        </motion.div>

        <div className="border border-hull bg-void/50 backdrop-blur">
          <div className="flex justify-between items-center p-3 border-b border-hull/30">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emergency rounded-full animate-pulse" />
              <span className="font-mono text-[10px] text-static/40">
                СИЛА СИГНАЛА: {signalStrength.toFixed(1)}%
              </span>
            </div>
            <span className="font-mono text-[10px] text-static/20">
              КАН: {Math.floor(signalStrength / 10)}
            </span>
          </div>
          <div className="min-h-[180px] flex items-center justify-center p-6">
            <p className="text-xl md:text-2xl font-mono text-static leading-relaxed">
              <span className="text-emergency/70 mr-2">&gt;</span>
              {displayText}
              <span className="animate-pulse ml-1">|</span>
            </p>
          </div>
        </div>

        <div className="mt-4 flex justify-center gap-1">
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                height: [Math.random() * 10, Math.random() * 20, Math.random() * 5],
                opacity: [0.3, 0.8, 0.3]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: Math.random() * 2 + 1,
                delay: Math.random() * 2
              }}
              className="w-1 bg-emergency/30"
            />
          ))}
        </div>
      </div>
    </section>
  )
}