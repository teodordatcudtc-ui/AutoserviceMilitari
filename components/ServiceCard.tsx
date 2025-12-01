'use client'

import { motion } from 'framer-motion'
import { useState, useRef } from 'react'
import Link from 'next/link'
import { IconType } from 'react-icons'

interface ServiceCardProps {
  title: string
  description: string
  icon: IconType
  href: string
  delay?: number
}

const ServiceCard = ({ title, description, icon: Icon, href, delay = 0 }: ServiceCardProps) => {
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const card = cardRef.current
    const rect = card.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const rotateXValue = (e.clientY - centerY) / 10
    const rotateYValue = (centerX - e.clientX) / 10

    setRotateX(rotateXValue)
    setRotateY(rotateYValue)
  }

  const handleMouseLeave = () => {
    setRotateX(0)
    setRotateY(0)
  }

  return (
    <Link href={href}>
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative h-full"
      >
        <motion.div
          style={{
            transformStyle: 'preserve-3d',
            rotateX: rotateX,
            rotateY: rotateY,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="h-full bg-white border border-gray-200 rounded-xl p-6 hover:border-premium-blue/50 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden"
        >
          {/* Glow effect on hover */}
          <div className="absolute inset-0 bg-premium-blue/0 group-hover:bg-premium-blue/5 transition-all duration-300 rounded-xl"></div>

          {/* Content */}
          <div className="relative z-10">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-16 h-16 bg-premium-blue/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-premium-blue/30 transition-colors"
            >
              <Icon className="text-premium-blue text-3xl" />
            </motion.div>

            <h3 className="text-xl font-bold text-premium-black mb-3 group-hover:text-premium-blue transition-colors">
              {title}
            </h3>

            <p className="text-premium-black/70 text-sm leading-relaxed">
              {description}
            </p>

            <motion.div
              className="mt-6 flex items-center text-premium-blue font-semibold"
              initial={{ x: 0 }}
              whileHover={{ x: 5 }}
            >
              <span className="text-sm">Află mai multe</span>
              <motion.span
                className="ml-2"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.div>
          </div>

          {/* Shine effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100"
            initial={{ x: '-100%' }}
            whileHover={{ x: '100%' }}
            transition={{ duration: 0.6 }}
          />
        </motion.div>
      </motion.div>
    </Link>
  )
}

export default ServiceCard

