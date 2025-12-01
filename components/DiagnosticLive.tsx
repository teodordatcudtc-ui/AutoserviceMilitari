'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiZap, FiDroplet, FiWind, FiSettings, FiBattery } from 'react-icons/fi'

const DiagnosticLive = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  const diagnosticItems = [
    { icon: FiZap, label: 'Sistem Electric', delay: 0 },
    { icon: FiDroplet, label: 'Lichide', delay: 0.2 },
    { icon: FiWind, label: 'Aer Condiționat', delay: 0.4 },
    { icon: FiSettings, label: 'Motor', delay: 0.6 },
    { icon: FiBattery, label: 'Baterie', delay: 0.8 },
  ]

  return (
    <section ref={ref} className="py-20 bg-premium-dark relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-premium-white">Diagnostic</span>{' '}
            <span className="text-premium-red">Live</span>
          </h2>
          <p className="text-premium-white/70 text-lg max-w-2xl mx-auto">
            Scanează sistemul mașinii tale în timp real cu tehnologie avansată
          </p>
        </motion.div>

        {/* Car Outline Animation */}
        <div className="relative max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            {/* Simplified car outline SVG */}
            <svg
              viewBox="0 0 400 200"
              className="w-full h-auto"
              style={{ filter: 'drop-shadow(0 0 20px rgba(217, 4, 41, 0.3))' }}
            >
              {/* Car body */}
              <motion.path
                d="M50 120 Q50 80 100 80 L300 80 Q350 80 350 120 L350 160 L320 160 L320 180 L280 180 L280 160 L120 160 L120 180 L80 180 L80 160 L50 160 Z"
                fill="none"
                stroke="#D90429"
                strokeWidth="3"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                transition={{ duration: 2, delay: 0.5 }}
              />
              {/* Windows */}
              <motion.rect
                x="120"
                y="90"
                width="60"
                height="40"
                fill="none"
                stroke="#D90429"
                strokeWidth="2"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 1.5 }}
              />
              <motion.rect
                x="220"
                y="90"
                width="60"
                height="40"
                fill="none"
                stroke="#D90429"
                strokeWidth="2"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 1.7 }}
              />
              {/* Wheels */}
              <motion.circle
                cx="120"
                cy="160"
                r="20"
                fill="none"
                stroke="#D90429"
                strokeWidth="3"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 2 }}
              />
              <motion.circle
                cx="280"
                cy="160"
                r="20"
                fill="none"
                stroke="#D90429"
                strokeWidth="3"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 2.2 }}
              />
            </svg>

            {/* Scanning line effect */}
            {inView && (
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ y: 0 }}
                animate={{ y: '100%' }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 1,
                  ease: 'linear',
                }}
              >
                <div className="h-1 bg-gradient-to-r from-transparent via-premium-red to-transparent opacity-50"></div>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Diagnostic Icons */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {diagnosticItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.8 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{
                  duration: 0.6,
                  delay: item.delay + 2.5,
                  type: 'spring',
                  stiffness: 100,
                }}
                className="flex flex-col items-center"
              >
                <motion.div
                  className="w-20 h-20 rounded-full bg-premium-red/20 flex items-center justify-center mb-4 relative"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <Icon className="text-premium-red text-3xl" />
                  {inView && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-premium-red"
                      initial={{ scale: 1, opacity: 1 }}
                      animate={{ scale: 1.5, opacity: 0 }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: item.delay + 2.5,
                      }}
                    />
                  )}
                </motion.div>
                <span className="text-premium-white/80 text-sm font-medium text-center">
                  {item.label}
                </span>
                <motion.div
                  className="mt-2 h-1 bg-premium-red rounded-full"
                  initial={{ width: 0 }}
                  animate={inView ? { width: '100%' } : {}}
                  transition={{
                    duration: 1,
                    delay: item.delay + 3,
                  }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default DiagnosticLive

