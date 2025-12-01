'use client'

import { motion } from 'framer-motion'
import { FiArrowRight, FiPlay, FiPhone, FiCheckCircle, FiTool, FiZap } from 'react-icons/fi'
import Link from 'next/link'
import Image from 'next/image'

const HeroSection = () => {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-100 via-white to-gray-50 pt-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232563EB' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Mobile Background Image */}
      <div className="lg:hidden absolute inset-0 z-0">
        <Image
          src="/hero-service.jpg"
          alt="Service Auto"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-premium-black/70 z-10"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-premium-blue/10 text-premium-blue px-4 py-2 rounded-full mb-6"
            >
              <FiCheckCircle className="text-lg" />
              <span className="text-sm font-semibold">5+ ani experiență</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="text-5xl md:text-6xl lg:text-7xl font-black mb-6"
            >
              <span className="text-premium-black lg:text-premium-black text-white lg:text-premium-black">Autoservice</span>
              <br />
              <span className="text-premium-blue">Militari</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-lg md:text-xl text-premium-black/80 lg:text-premium-black/80 text-white/90 lg:text-premium-black/80 mb-8"
            >
              Experiență, calitate și profesionalism pentru mașina ta. Service auto de încredere în București Sector 6.
            </motion.p>

            {/* Features Icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-wrap gap-4 mb-8 justify-center lg:justify-start"
            >
              <div className="flex items-center space-x-2 text-premium-black/70 lg:text-premium-black/70 text-white/90 lg:text-premium-black/70">
                <FiTool className="text-premium-blue" />
                <span className="text-sm font-medium">Echipamente moderne</span>
              </div>
              <div className="flex items-center space-x-2 text-premium-black/70 lg:text-premium-black/70 text-white/90 lg:text-premium-black/70">
                <FiZap className="text-premium-blue" />
                <span className="text-sm font-medium">Diagnostic rapid</span>
              </div>
              <div className="flex items-center space-x-2 text-premium-black/70 lg:text-premium-black/70 text-white/90 lg:text-premium-black/70">
                <FiCheckCircle className="text-premium-blue" />
                <span className="text-sm font-medium">Garanție completă</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative px-8 py-4 bg-premium-blue text-white rounded-lg font-bold text-lg overflow-hidden glow-blue-hover shadow-lg w-full sm:w-auto"
                >
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <FiPhone />
                    <span>Programează acum</span>
                    <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-premium-blue to-blue-600"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
              </Link>

              <Link href="/servicii">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border-2 border-premium-blue text-premium-blue rounded-lg font-bold text-lg hover:bg-premium-blue hover:text-white transition-all shadow-md w-full sm:w-auto bg-white/10 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none"
                >
                  <span className="flex items-center justify-center space-x-2 text-white lg:text-premium-blue">
                    <FiPlay />
                    <span>Vezi serviciile</span>
                  </span>
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Image Content - redesigned - hidden on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-premium-blue/20">
              <Image
                src="/hero-service.jpg"
                alt="Service Auto - Autoservice Militari"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-br from-premium-blue/10 via-transparent to-transparent"></div>
              
              {/* Decorative elements */}
              <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm rounded-full p-4 shadow-xl">
                <FiPhone className="text-premium-blue text-2xl" />
              </div>
              
              {/* Stats overlay */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-xl">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-black text-premium-blue">5+</div>
                    <div className="text-xs text-premium-black/70">Ani experiență</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-premium-blue">5000+</div>
                    <div className="text-xs text-premium-black/70">Clienți</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-premium-blue">98%</div>
                    <div className="text-xs text-premium-black/70">Satisfacție</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating badge */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -bottom-4 -left-4 bg-premium-blue text-white px-6 py-3 rounded-xl shadow-xl z-10"
            >
              <div className="flex items-center space-x-2">
                <FiCheckCircle className="text-lg" />
                <p className="font-bold text-sm">Service certificat</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
