'use client'

import { motion } from 'framer-motion'

export default function TechStackSlide() {
  const technologies = [
    { name: 'HTML5', icon: '🌐', color: '#E34F26' },
    { name: 'CSS3', icon: '🎨', color: '#1572B6' },
    { name: 'JavaScript', icon: '⚡', color: '#F7DF1E' },
    { name: 'React', icon: '⚛️', color: '#61DAFB' },
    { name: 'Node.js', icon: '🚀', color: '#339933' },
    { name: 'APIs', icon: '🔌', color: '#FF6B6B' }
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
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Title with Zoom Effect */}
      <motion.div
        initial={{ scale: 0, rotateZ: -180 }}
        animate={{ scale: 1, rotateZ: 0 }}
        transition={{ duration: 1, type: 'spring', stiffness: 100 }}
        style={{
          fontSize: 'clamp(2rem, 6vw, 5rem)',
          fontWeight: 800,
          marginBottom: '4rem',
          background: 'linear-gradient(135deg, #00ffff, #ff00ff)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textAlign: 'center',
          textShadow: '0 0 40px rgba(0, 255, 255, 0.5)'
        }}
      >
        TECHNOLOGY STACK
      </motion.div>

      {/* Tech Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '2rem',
        maxWidth: '1200px',
        width: '100%',
        padding: '0 2rem'
      }}>
        {technologies.map((tech, index) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, y: 100, rotateX: -90 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{
              delay: 0.5 + index * 0.1,
              duration: 0.6,
              type: 'spring',
              stiffness: 100
            }}
            whileHover={{
              scale: 1.1,
              rotateY: 10,
              z: 50
            }}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
              border: '2px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '20px',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
              transformStyle: 'preserve-3d',
              perspective: '1000px'
            }}
          >
            {/* Glowing Background */}
            <motion.div
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.2
              }}
              style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                background: `radial-gradient(circle, ${tech.color}33 0%, transparent 70%)`,
                pointerEvents: 'none'
              }}
            />

            {/* Icon */}
            <motion.div
              animate={{
                rotateY: [0, 360]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear'
              }}
              style={{
                fontSize: '4rem',
                marginBottom: '1rem',
                filter: 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.5))',
                position: 'relative',
                zIndex: 1
              }}
            >
              {tech.icon}
            </motion.div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: tech.color,
                textShadow: `0 0 20px ${tech.color}80`,
                position: 'relative',
                zIndex: 1
              }}
            >
              {tech.name}
            </motion.div>

            {/* Animated Border */}
            <motion.div
              animate={{
                rotate: 360
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'linear'
              }}
              style={{
                position: 'absolute',
                width: '120%',
                height: '120%',
                border: `2px solid ${tech.color}40`,
                borderRadius: '20px',
                borderTop: `2px solid ${tech.color}`,
                borderRight: 'transparent',
                pointerEvents: 'none'
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Connecting Lines Animation */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          opacity: 0.3
        }}
      >
        {[...Array(10)].map((_, i) => (
          <motion.line
            key={i}
            initial={{
              x1: `${Math.random() * 100}%`,
              y1: `${Math.random() * 100}%`,
              x2: `${Math.random() * 100}%`,
              y2: `${Math.random() * 100}%`
            }}
            animate={{
              x2: `${Math.random() * 100}%`,
              y2: `${Math.random() * 100}%`
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              repeatType: 'reverse'
            }}
            stroke={i % 2 === 0 ? '#00ffff' : '#ff00ff'}
            strokeWidth="2"
          />
        ))}
      </svg>
    </div>
  )
}
