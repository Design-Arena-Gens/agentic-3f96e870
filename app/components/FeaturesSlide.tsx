'use client'

import { motion } from 'framer-motion'

export default function FeaturesSlide() {
  const features = [
    {
      title: 'RESPONSIVE',
      desc: 'Works seamlessly on all devices',
      icon: '📱',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'INTERACTIVE',
      desc: 'Engaging user experience',
      icon: '✨',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      title: 'MODERN',
      desc: 'Latest web technologies',
      icon: '🚀',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      title: 'OPTIMIZED',
      desc: 'Lightning fast performance',
      icon: '⚡',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    }
  ]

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
      {/* Animated Title with Text Mask */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
        style={{
          position: 'relative',
          marginBottom: '4rem'
        }}
      >
        <motion.div
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
          }}
          transition={{ duration: 5, repeat: Infinity }}
          style={{
            fontSize: 'clamp(2rem, 6vw, 5rem)',
            fontWeight: 900,
            background: 'linear-gradient(90deg, #00ffff, #ff00ff, #00ffff, #ff00ff)',
            backgroundSize: '300% 100%',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textTransform: 'uppercase',
            letterSpacing: '0.1em'
          }}
        >
          KEY FEATURES
        </motion.div>
      </motion.div>

      {/* Features Grid with 3D Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '2rem',
        maxWidth: '1200px',
        width: '100%',
        perspective: '1000px'
      }}>
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              rotateY: -90,
              z: -100
            }}
            animate={{
              opacity: 1,
              rotateY: 0,
              z: 0
            }}
            transition={{
              delay: 0.3 + index * 0.2,
              duration: 0.8,
              type: 'spring',
              stiffness: 80
            }}
            whileHover={{
              scale: 1.05,
              rotateY: 10,
              z: 50,
              boxShadow: '0 20px 60px rgba(0, 255, 255, 0.4)'
            }}
            style={{
              position: 'relative',
              aspectRatio: '1',
              transformStyle: 'preserve-3d',
              cursor: 'pointer'
            }}
          >
            {/* Card Container */}
            <div style={{
              width: '100%',
              height: '100%',
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1.5rem',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Animated Gradient Background */}
              <motion.div
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scale: [1, 1.5, 1]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.5
                }}
                style={{
                  position: 'absolute',
                  width: '200%',
                  height: '200%',
                  background: feature.gradient,
                  filter: 'blur(40px)',
                  opacity: 0.3,
                  pointerEvents: 'none'
                }}
              />

              {/* Icon with Rotation */}
              <motion.div
                animate={{
                  rotateZ: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{
                  rotateZ: { duration: 4, repeat: Infinity, ease: 'linear' },
                  scale: { duration: 2, repeat: Infinity }
                }}
                style={{
                  fontSize: '5rem',
                  position: 'relative',
                  zIndex: 1,
                  filter: 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.5))'
                }}
              >
                {feature.icon}
              </motion.div>

              {/* Title */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.2 }}
                style={{
                  fontSize: '1.8rem',
                  fontWeight: 'bold',
                  background: feature.gradient,
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textAlign: 'center',
                  position: 'relative',
                  zIndex: 1,
                  letterSpacing: '0.05em'
                }}
              >
                {feature.title}
              </motion.div>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 + index * 0.2 }}
                style={{
                  color: 'rgba(255, 255, 255, 0.7)',
                  textAlign: 'center',
                  fontSize: '1rem',
                  position: 'relative',
                  zIndex: 1
                }}
              >
                {feature.desc}
              </motion.div>

              {/* Corner Accents */}
              {[0, 1, 2, 3].map((corner) => (
                <motion.div
                  key={corner}
                  animate={{
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: corner * 0.2
                  }}
                  style={{
                    position: 'absolute',
                    width: '20px',
                    height: '20px',
                    ...(corner === 0 && { top: '10px', left: '10px' }),
                    ...(corner === 1 && { top: '10px', right: '10px' }),
                    ...(corner === 2 && { bottom: '10px', left: '10px' }),
                    ...(corner === 3 && { bottom: '10px', right: '10px' }),
                    border: '2px solid',
                    borderImage: feature.gradient,
                    borderImageSlice: 1,
                    ...(corner === 0 && { borderRight: 'none', borderBottom: 'none' }),
                    ...(corner === 1 && { borderLeft: 'none', borderBottom: 'none' }),
                    ...(corner === 2 && { borderRight: 'none', borderTop: 'none' }),
                    ...(corner === 3 && { borderLeft: 'none', borderTop: 'none' })
                  }}
                />
              ))}

              {/* Scanning Effect */}
              <motion.div
                animate={{
                  y: ['-100%', '200%']
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: index * 0.5
                }}
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '2px',
                  background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent)',
                  pointerEvents: 'none'
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Data Stream Effect */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: -20 }}
          animate={{
            opacity: [0, 1, 0],
            y: ['0vh', '100vh']
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3
          }}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            fontSize: '0.8rem',
            color: i % 2 === 0 ? '#00ffff' : '#ff00ff',
            fontFamily: 'monospace',
            pointerEvents: 'none',
            textShadow: `0 0 10px ${i % 2 === 0 ? '#00ffff' : '#ff00ff'}`
          }}
        >
          {Math.random() > 0.5 ? '1' : '0'}
        </motion.div>
      ))}
    </div>
  )
}
