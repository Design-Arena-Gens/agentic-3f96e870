'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import Scene3D from './components/Scene3D'
import HeroSlide from './components/HeroSlide'
import IntroSlide from './components/IntroSlide'
import TechStackSlide from './components/TechStackSlide'
import ProjectShowcase from './components/ProjectShowcase'
import FeaturesSlide from './components/FeaturesSlide'
import DemoSlide from './components/DemoSlide'
import ConclusionSlide from './components/ConclusionSlide'

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [direction, setDirection] = useState(0)
  const [mounted, setMounted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll()

  const slides = [
    { component: HeroSlide, name: 'hero' },
    { component: IntroSlide, name: 'intro' },
    { component: TechStackSlide, name: 'tech' },
    { component: ProjectShowcase, name: 'project' },
    { component: FeaturesSlide, name: 'features' },
    { component: DemoSlide, name: 'demo' },
    { component: ConclusionSlide, name: 'conclusion' }
  ]

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > 10) {
        e.preventDefault()
        const newSlide = e.deltaY > 0
          ? Math.min(currentSlide + 1, slides.length - 1)
          : Math.max(currentSlide - 1, 0)

        if (newSlide !== currentSlide) {
          setDirection(e.deltaY > 0 ? 1 : -1)
          setCurrentSlide(newSlide)
        }
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault()
        const newSlide = Math.min(currentSlide + 1, slides.length - 1)
        if (newSlide !== currentSlide) {
          setDirection(1)
          setCurrentSlide(newSlide)
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        const newSlide = Math.max(currentSlide - 1, 0)
        if (newSlide !== currentSlide) {
          setDirection(-1)
          setCurrentSlide(newSlide)
        }
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [mounted, currentSlide, slides.length])

  const slideVariants = {
    enter: (direction: number) => ({
      y: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.8,
      rotateX: direction > 0 ? -30 : 30
    }),
    center: {
      y: 0,
      opacity: 1,
      scale: 1,
      rotateX: 0
    },
    exit: (direction: number) => ({
      y: direction > 0 ? '-100%' : '100%',
      opacity: 0,
      scale: 0.8,
      rotateX: direction > 0 ? 30 : -30
    })
  }

  const CurrentSlideComponent = slides[currentSlide].component

  return (
    <main ref={containerRef} style={{
      height: '100vh',
      width: '100vw',
      overflow: 'hidden',
      position: 'relative',
      perspective: '1000px'
    }}>
      <Scene3D currentSlide={currentSlide} />

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            y: { type: 'spring', stiffness: 300, damping: 30 },
            opacity: { duration: 0.5 },
            scale: { duration: 0.5 },
            rotateX: { duration: 0.5 }
          }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            transformStyle: 'preserve-3d'
          }}
        >
          <CurrentSlideComponent />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Dots */}
      <div style={{
        position: 'fixed',
        right: '2rem',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        {slides.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => {
              setDirection(index > currentSlide ? 1 : -1)
              setCurrentSlide(index)
            }}
            whileHover={{ scale: 1.5 }}
            whileTap={{ scale: 0.9 }}
            style={{
              width: currentSlide === index ? '12px' : '8px',
              height: currentSlide === index ? '12px' : '8px',
              borderRadius: '50%',
              border: '2px solid rgba(255, 255, 255, 0.5)',
              background: currentSlide === index
                ? 'linear-gradient(135deg, #00ffff, #ff00ff)'
                : 'transparent',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: currentSlide === index
                ? '0 0 20px rgba(0, 255, 255, 0.8)'
                : 'none'
            }}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          zIndex: 1000,
          fontFamily: 'monospace',
          fontSize: '1.2rem',
          color: 'rgba(255, 255, 255, 0.6)',
          textShadow: '0 0 10px rgba(0, 255, 255, 0.5)'
        }}
      >
        {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
      </motion.div>
    </main>
  )
}
