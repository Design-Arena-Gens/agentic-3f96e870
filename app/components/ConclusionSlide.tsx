'use client'

import { motion } from 'framer-motion'

export default function ConclusionSlide() {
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
      {/* Radial Gradient Background */}
      <motion.div
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ duration: 4, repeat: Infinity }}
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle, rgba(0, 255, 255, 0.3) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }}
      />

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, type: 'spring', stiffness: 100 }}
        style={{
          textAlign: 'center',
          zIndex: 1,
          maxWidth: '1000px'
        }}
      >
        {/* Main Title */}
        <motion.div
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
          }}
          transition={{ duration: 5, repeat: Infinity }}
          style={{
            fontSize: 'clamp(2.5rem, 8vw, 6rem)',
            fontWeight: 900,
            background: 'linear-gradient(90deg, #00ffff, #ff00ff, #00ffff, #ff00ff)',
            backgroundSize: '300% 100%',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '2rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em'
          }}
        >
          THANK YOU
        </motion.div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          style={{
            fontSize: 'clamp(1.2rem, 3vw, 2rem)',
            color: 'rgba(255, 255, 255, 0.8)',
            marginBottom: '3rem',
            fontWeight: 300
          }}
        >
          The Future of Web Development
        </motion.div>

        {/* Quote Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
            border: '2px solid rgba(0, 255, 255, 0.3)',
            borderRadius: '20px',
            padding: '2rem 3rem',
            marginBottom: '3rem',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Quote Marks */}
          <div style={{
            fontSize: '4rem',
            color: 'rgba(0, 255, 255, 0.3)',
            position: 'absolute',
            top: '10px',
            left: '20px',
            lineHeight: 1
          }}>
            "
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.5rem)',
              fontStyle: 'italic',
              color: 'rgba(255, 255, 255, 0.9)',
              lineHeight: '1.8',
              position: 'relative',
              zIndex: 1
            }}
          >
            Building the web is about creating experiences that inspire,
            <br />
            connect, and empower users around the globe.
          </motion.p>

          <div style={{
            fontSize: '4rem',
            color: 'rgba(255, 0, 255, 0.3)',
            position: 'absolute',
            bottom: '10px',
            right: '20px',
            lineHeight: 1
          }}>
            "
          </div>

          {/* Shimmer Effect */}
          <motion.div
            animate={{
              x: ['-100%', '200%']
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear'
            }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '50%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent)',
              pointerEvents: 'none'
            }}
          />
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            alignItems: 'center'
          }}
        >
          <div style={{
            fontSize: '1.2rem',
            color: 'rgba(255, 255, 255, 0.6)',
            marginBottom: '1rem'
          }}>
            Let's Connect
          </div>

          {/* Social Links */}
          <div style={{
            display: 'flex',
            gap: '1.5rem',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            {[
              { name: 'GitHub', icon: '💻', color: '#00ffff' },
              { name: 'LinkedIn', icon: '💼', color: '#ff00ff' },
              { name: 'Twitter', icon: '🐦', color: '#00ffff' },
              { name: 'Email', icon: '📧', color: '#ff00ff' }
            ].map((social, i) => (
              <motion.div
                key={social.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.7 + i * 0.1 }}
                whileHover={{
                  scale: 1.2,
                  boxShadow: `0 0 30px ${social.color}80`
                }}
                whileTap={{ scale: 0.9 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.8rem 1.5rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(10px)',
                  border: `1px solid ${social.color}40`,
                  borderRadius: '50px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>{social.icon}</span>
                <span style={{
                  color: social.color,
                  fontWeight: '600',
                  fontSize: '1rem'
                }}>
                  {social.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Animated Ring */}
      <motion.div
        animate={{
          scale: [1, 2, 1],
          opacity: [0.5, 0, 0.5],
          rotate: 360
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'linear'
        }}
        style={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          border: '2px solid rgba(0, 255, 255, 0.5)',
          borderRadius: '50%',
          pointerEvents: 'none'
        }}
      />

      {/* Floating Elements */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -50, 0],
            opacity: [0, 1, 0],
            scale: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: 'easeInOut'
          }}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${4 + Math.random() * 8}px`,
            height: `${4 + Math.random() * 8}px`,
            borderRadius: '50%',
            background: i % 2 === 0 ? '#00ffff' : '#ff00ff',
            boxShadow: `0 0 ${10 + Math.random() * 20}px ${i % 2 === 0 ? '#00ffff' : '#ff00ff'}`,
            pointerEvents: 'none'
          }}
        />
      ))}

      {/* Footer Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          fontSize: '0.9rem',
          color: 'rgba(255, 255, 255, 0.4)',
          fontFamily: 'monospace',
          zIndex: 2
        }}
      >
        Press ESC to exit | Arrow keys to navigate
      </motion.div>
    </div>
  )
}
