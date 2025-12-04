'use client'

import { motion } from 'framer-motion'

export default function IntroSlide() {
  const textContent = [
    "Modern web development transforms ideas into reality",
    "Building experiences that connect and inspire",
    "Where creativity meets cutting-edge technology"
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
      {/* Title with Mask Effect */}
      <motion.div
        initial={{ clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' }}
        animate={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
        transition={{ duration: 1, ease: 'easeInOut' }}
        style={{
          fontSize: 'clamp(2rem, 6vw, 5rem)',
          fontWeight: 800,
          marginBottom: '3rem',
          background: 'linear-gradient(135deg, #00ffff, #ffffff, #ff00ff)',
          backgroundSize: '200% 200%',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textAlign: 'center'
        }}
      >
        WHAT IS WEB DEVELOPMENT?
      </motion.div>

      {/* Content Cards */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
        maxWidth: '900px',
        width: '100%'
      }}>
        {textContent.map((text, index) => (
          <motion.div
            key={index}
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{
              delay: 0.5 + index * 0.2,
              duration: 0.8,
              type: 'spring',
              stiffness: 100
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 40px rgba(0, 255, 255, 0.5)'
            }}
            style={{
              padding: '2rem',
              background: 'rgba(255, 255, 255, 0.03)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(0, 255, 255, 0.2)',
              borderRadius: '10px',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Animated Border */}
            <motion.div
              animate={{
                x: ['-100%', '200%']
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
                delay: index * 0.5
              }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '50%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(0, 255, 255, 0.3), transparent)',
                pointerEvents: 'none'
              }}
            />

            {/* Number Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7 + index * 0.2, type: 'spring', stiffness: 200 }}
              style={{
                position: 'absolute',
                top: '-15px',
                left: '2rem',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #00ffff, #ff00ff)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                fontSize: '1.2rem',
                boxShadow: '0 0 20px rgba(0, 255, 255, 0.6)'
              }}
            >
              {index + 1}
            </motion.div>

            {/* Text Content */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 + index * 0.2 }}
              style={{
                fontSize: 'clamp(1rem, 2vw, 1.5rem)',
                color: 'rgba(255, 255, 255, 0.9)',
                lineHeight: '1.6',
                marginTop: '1rem',
                position: 'relative',
                zIndex: 1
              }}
            >
              {text}
            </motion.p>
          </motion.div>
        ))}
      </div>

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.5, 1]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2
          }}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: i % 2 === 0 ? '#00ffff' : '#ff00ff',
            boxShadow: `0 0 10px ${i % 2 === 0 ? '#00ffff' : '#ff00ff'}`,
            pointerEvents: 'none'
          }}
        />
      ))}
    </div>
  )
}
