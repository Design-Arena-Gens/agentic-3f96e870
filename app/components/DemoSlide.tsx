'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function DemoSlide() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '2rem',
      position: 'relative'
    }}>
      {/* Title with Glitch Animation */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        style={{
          fontSize: 'clamp(2rem, 6vw, 5rem)',
          fontWeight: 900,
          marginBottom: '3rem',
          position: 'relative'
        }}
      >
        <motion.span
          animate={{
            textShadow: [
              '0 0 10px #00ffff, 0 0 20px #00ffff',
              '0 0 20px #ff00ff, 0 0 40px #ff00ff',
              '0 0 10px #00ffff, 0 0 20px #00ffff'
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            background: 'linear-gradient(135deg, #00ffff, #ff00ff)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          LIVE DEMO
        </motion.span>
      </motion.div>

      {/* Demo Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotateX: -30 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        style={{
          maxWidth: '900px',
          width: '100%',
          position: 'relative',
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Music Player Mock */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          style={{
            background: 'rgba(10, 10, 10, 0.9)',
            backdropFilter: 'blur(20px)',
            borderRadius: '30px',
            border: '2px solid rgba(255, 255, 255, 0.1)',
            padding: '3rem 2rem',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Holographic Effect */}
          <motion.div
            animate={{
              background: [
                'linear-gradient(135deg, rgba(0, 255, 255, 0.1) 0%, rgba(255, 0, 255, 0.1) 100%)',
                'linear-gradient(135deg, rgba(255, 0, 255, 0.1) 0%, rgba(0, 255, 255, 0.1) 100%)'
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              pointerEvents: 'none'
            }}
          />

          {/* Album Art */}
          <motion.div
            animate={{
              rotate: isPlaying ? 360 : 0,
              boxShadow: isPlaying
                ? ['0 0 40px rgba(0, 255, 255, 0.5)', '0 0 80px rgba(255, 0, 255, 0.5)', '0 0 40px rgba(0, 255, 255, 0.5)']
                : '0 0 20px rgba(255, 255, 255, 0.2)'
            }}
            transition={{
              rotate: { duration: 3, repeat: Infinity, ease: 'linear' },
              boxShadow: { duration: 2, repeat: Infinity }
            }}
            style={{
              width: '200px',
              height: '200px',
              margin: '0 auto 2rem',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '5rem',
              position: 'relative',
              zIndex: 1,
              cursor: 'pointer'
            }}
            onClick={() => setIsPlaying(!isPlaying)}
          >
            🎵
          </motion.div>

          {/* Track Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{
              textAlign: 'center',
              marginBottom: '2rem',
              position: 'relative',
              zIndex: 1
            }}
          >
            <div style={{
              fontSize: '1.8rem',
              fontWeight: 'bold',
              color: '#fff',
              marginBottom: '0.5rem'
            }}>
              Synthwave Dreams
            </div>
            <div style={{
              fontSize: '1.2rem',
              color: 'rgba(255, 255, 255, 0.6)'
            }}>
              Digital Artist
            </div>
          </motion.div>

          {/* Progress Bar */}
          <div style={{
            width: '100%',
            height: '6px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '3px',
            marginBottom: '2rem',
            position: 'relative',
            overflow: 'hidden',
            zIndex: 1
          }}>
            <motion.div
              animate={{
                width: isPlaying ? ['0%', '100%'] : '30%'
              }}
              transition={{
                duration: 30,
                repeat: isPlaying ? Infinity : 0,
                ease: 'linear'
              }}
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #00ffff, #ff00ff)',
                borderRadius: '3px',
                boxShadow: '0 0 10px rgba(0, 255, 255, 0.8)'
              }}
            />
          </div>

          {/* Controls */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
            marginBottom: '2rem',
            position: 'relative',
            zIndex: 1
          }}>
            {[
              { icon: '⏮️', size: '2rem' },
              { icon: isPlaying ? '⏸️' : '▶️', size: '3rem', isMain: true },
              { icon: '⏭️', size: '2rem' }
            ].map((btn, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => btn.isMain && setIsPlaying(!isPlaying)}
                style={{
                  width: btn.isMain ? '70px' : '50px',
                  height: btn.isMain ? '70px' : '50px',
                  borderRadius: '50%',
                  background: btn.isMain
                    ? 'linear-gradient(135deg, #00ffff, #ff00ff)'
                    : 'rgba(255, 255, 255, 0.1)',
                  border: 'none',
                  fontSize: btn.size,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: btn.isMain ? '0 0 30px rgba(0, 255, 255, 0.5)' : 'none',
                  transition: 'all 0.3s ease'
                }}
              >
                {btn.icon}
              </motion.button>
            ))}
          </div>

          {/* Volume & Social Icons */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'relative',
            zIndex: 1
          }}>
            {/* Volume */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <span style={{ fontSize: '1.5rem' }}>🔊</span>
              <div style={{
                width: '100px',
                height: '4px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '2px',
                position: 'relative'
              }}>
                <motion.div
                  style={{
                    width: '70%',
                    height: '100%',
                    background: 'linear-gradient(90deg, #00ffff, #ff00ff)',
                    borderRadius: '2px'
                  }}
                />
              </div>
            </div>

            {/* Social Icons */}
            <div style={{
              display: 'flex',
              gap: '1rem'
            }}>
              {['🔗', '📱', '💬', '❤️'].map((icon, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.3, rotate: 360 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  style={{
                    fontSize: '1.5rem',
                    cursor: 'pointer',
                    filter: 'grayscale(50%)',
                    transition: 'filter 0.3s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.filter = 'grayscale(0%)'}
                  onMouseLeave={(e) => e.currentTarget.style.filter = 'grayscale(50%)'}
                >
                  {icon}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Visualizer Bars */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '3px',
            marginTop: '2rem',
            height: '60px',
            alignItems: 'flex-end',
            position: 'relative',
            zIndex: 1
          }}>
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                animate={isPlaying ? {
                  height: [`${20 + Math.random() * 20}%`, `${50 + Math.random() * 50}%`, `${20 + Math.random() * 20}%`]
                } : {
                  height: '30%'
                }}
                transition={{
                  duration: 0.3 + Math.random() * 0.5,
                  repeat: isPlaying ? Infinity : 0,
                  ease: 'easeInOut'
                }}
                style={{
                  width: '3px',
                  background: `linear-gradient(180deg, ${i % 2 === 0 ? '#00ffff' : '#ff00ff'}, transparent)`,
                  borderRadius: '2px',
                  minHeight: '10%'
                }}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Floating Particles */}
      {mounted && isPlaying && [...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
            y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
            opacity: 1
          }}
          animate={{
            x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : 0,
            y: typeof window !== 'undefined' ? Math.random() * window.innerHeight : 0,
            opacity: 0,
            scale: [1, 2, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.1
          }}
          style={{
            position: 'absolute',
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: i % 2 === 0 ? '#00ffff' : '#ff00ff',
            pointerEvents: 'none'
          }}
        />
      ))}
    </div>
  )
}
