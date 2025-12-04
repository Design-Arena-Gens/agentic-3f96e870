'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function HeroSlide() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mounted])

  const title = "WEB DEVELOPMENT"
  const subtitle = "THE FUTURE IS NOW"

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Gradient Background */}
      <motion.div
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(0, 255, 255, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(255, 0, 255, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 80%, rgba(0, 255, 255, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(0, 255, 255, 0.3) 0%, transparent 50%)',
          ]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 0
        }}
      />

      {/* Glowing Orb Following Mouse */}
      {mounted && (
        <motion.div
          animate={{
            x: mousePosition.x - (typeof window !== 'undefined' ? window.innerWidth / 2 : 0),
            y: mousePosition.y - (typeof window !== 'undefined' ? window.innerHeight / 2 : 0)
          }}
          transition={{ type: 'spring', damping: 30, stiffness: 200 }}
          style={{
            position: 'absolute',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 255, 255, 0.4) 0%, transparent 70%)',
            pointerEvents: 'none',
            filter: 'blur(40px)',
            zIndex: 1
          }}
        />
      )}

      {/* Main Title with Glitch Effect */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <motion.h1
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{
            fontSize: 'clamp(3rem, 10vw, 8rem)',
            fontWeight: 900,
            textAlign: 'center',
            background: 'linear-gradient(135deg, #00ffff, #ff00ff, #00ffff)',
            backgroundSize: '200% 200%',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            position: 'relative',
            textShadow: '0 0 80px rgba(0, 255, 255, 0.5)',
            marginBottom: '1rem'
          }}
        >
          {title.split('').map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.5 + i * 0.05,
                type: 'spring',
                stiffness: 200
              }}
              whileHover={{
                scale: 1.2,
                color: '#00ffff',
                textShadow: '0 0 20px #00ffff'
              }}
              style={{ display: 'inline-block', marginRight: char === ' ' ? '1rem' : '0' }}
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          style={{
            fontSize: 'clamp(1rem, 3vw, 2rem)',
            textAlign: 'center',
            color: 'rgba(255, 255, 255, 0.6)',
            letterSpacing: '0.5em',
            fontWeight: 300,
            marginBottom: '3rem'
          }}
        >
          {subtitle}
        </motion.div>

        {/* Animated Lines */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 2 }}
          style={{
            height: '2px',
            width: '300px',
            margin: '0 auto',
            background: 'linear-gradient(90deg, transparent, #00ffff, #ff00ff, transparent)',
            position: 'relative'
          }}
        >
          <motion.div
            animate={{
              x: ['-100%', '200%']
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              width: '50px',
              height: '100%',
              background: 'white',
              boxShadow: '0 0 20px rgba(255, 255, 255, 0.8)',
              filter: 'blur(2px)'
            }}
          />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          opacity: { delay: 2.5, duration: 1 },
          y: { repeat: Infinity, duration: 1.5, ease: 'easeInOut' }
        }}
        style={{
          position: 'absolute',
          bottom: '3rem',
          fontSize: '0.9rem',
          color: 'rgba(255, 255, 255, 0.5)',
          textAlign: 'center',
          zIndex: 2
        }}
      >
        <div style={{ marginBottom: '0.5rem' }}>SCROLL TO EXPLORE</div>
        <div style={{
          width: '2px',
          height: '40px',
          background: 'linear-gradient(180deg, rgba(0, 255, 255, 0.8), transparent)',
          margin: '0 auto'
        }} />
      </motion.div>

      {/* Corner Decorations */}
      {[
        { top: '2rem', left: '2rem', rotate: 0 },
        { top: '2rem', right: '2rem', rotate: 90 },
        { bottom: '2rem', left: '2rem', rotate: -90 },
        { bottom: '2rem', right: '2rem', rotate: 180 }
      ].map((pos, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2 + i * 0.1, duration: 0.5 }}
          style={{
            position: 'absolute',
            ...pos,
            width: '40px',
            height: '40px',
            border: '2px solid rgba(0, 255, 255, 0.5)',
            borderBottom: 'none',
            borderRight: 'none',
            transform: `rotate(${pos.rotate}deg)`,
            zIndex: 2
          }}
        />
      ))}
    </div>
  )
}
