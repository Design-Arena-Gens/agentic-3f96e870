'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function ProjectShowcase() {
  const [isHovered, setIsHovered] = useState(false)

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
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          fontSize: 'clamp(2rem, 6vw, 5rem)',
          fontWeight: 800,
          marginBottom: '3rem',
          background: 'linear-gradient(135deg, #00ffff, #ff00ff)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textAlign: 'center'
        }}
      >
        MY PROJECT
      </motion.div>

      {/* Project Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        style={{
          maxWidth: '1000px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem'
        }}
      >
        {/* Screenshot Area with Holographic Effect */}
        <motion.div
          whileHover={{ scale: 1.02, rotateY: 5 }}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16/9',
            background: 'linear-gradient(135deg, rgba(0, 255, 255, 0.1), rgba(255, 0, 255, 0.1))',
            borderRadius: '20px',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transformStyle: 'preserve-3d',
            perspective: '1000px'
          }}
        >
          {/* Animated Border */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              background: 'conic-gradient(from 0deg, transparent 0deg, #00ffff 90deg, transparent 180deg, #ff00ff 270deg, transparent 360deg)',
              opacity: isHovered ? 0.6 : 0.3,
              transition: 'opacity 0.3s'
            }}
          />

          {/* Inner Content */}
          <div style={{
            position: 'relative',
            width: 'calc(100% - 4px)',
            height: 'calc(100% - 4px)',
            background: 'rgba(0, 0, 0, 0.8)',
            borderRadius: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: '1rem',
            padding: '2rem'
          }}>
            {/* Music Icon Animation */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              style={{
                fontSize: '5rem'
              }}
            >
              🎵
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{
                fontSize: 'clamp(1.5rem, 4vw, 3rem)',
                fontWeight: 'bold',
                background: 'linear-gradient(90deg, #00ffff, #ff00ff)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textAlign: 'center'
              }}
            >
              MUSIC PLAYER
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              style={{
                color: 'rgba(255, 255, 255, 0.7)',
                textAlign: 'center',
                fontSize: 'clamp(0.9rem, 2vw, 1.2rem)',
                maxWidth: '600px'
              }}
            >
              A modern, responsive music player built with cutting-edge web technologies
            </motion.p>

            {/* Sound Wave Animation */}
            <div style={{
              display: 'flex',
              gap: '4px',
              alignItems: 'flex-end',
              height: '40px'
            }}>
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    height: ['20%', '100%', '20%']
                  }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    delay: i * 0.05
                  }}
                  style={{
                    width: '4px',
                    background: 'linear-gradient(180deg, #00ffff, #ff00ff)',
                    borderRadius: '2px'
                  }}
                />
              ))}
            </div>
          </div>

          {/* Scanning Line Effect */}
          <motion.div
            animate={{
              y: ['-100%', '200%']
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear'
            }}
            style={{
              position: 'absolute',
              width: '100%',
              height: '2px',
              background: 'linear-gradient(90deg, transparent, rgba(0, 255, 255, 0.8), transparent)',
              boxShadow: '0 0 20px rgba(0, 255, 255, 0.8)',
              pointerEvents: 'none'
            }}
          />
        </motion.div>

        {/* Features Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem'
        }}>
          {[
            { icon: '🎧', text: 'Audio Playback', color: '#00ffff' },
            { icon: '📱', text: 'Responsive Design', color: '#ff00ff' },
            { icon: '🔗', text: 'Social Integration', color: '#00ff88' },
            { icon: '⚡', text: 'Fast Performance', color: '#ffaa00' }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                border: `1px solid ${feature.color}40`,
                borderRadius: '10px',
                padding: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                cursor: 'pointer'
              }}
            >
              <div style={{ fontSize: '2rem' }}>{feature.icon}</div>
              <div style={{
                color: feature.color,
                fontWeight: '600',
                fontSize: '1rem'
              }}>
                {feature.text}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Floating Social Icons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          display: 'flex',
          gap: '1rem'
        }}
      >
        {['Twitter', 'GitHub', 'LinkedIn', 'Instagram'].map((social, i) => (
          <motion.div
            key={social}
            whileHover={{ scale: 1.2, rotate: 360 }}
            transition={{ type: 'spring', stiffness: 300 }}
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #00ffff, #ff00ff)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '1.2rem',
              boxShadow: '0 0 20px rgba(0, 255, 255, 0.5)'
            }}
          >
            🔗
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
