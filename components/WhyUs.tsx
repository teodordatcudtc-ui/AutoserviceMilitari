'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiAward, FiClock, FiShield, FiUsers, FiTool, FiTrendingUp } from 'react-icons/fi'

const WhyUs = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  const features = [
    {
      icon: FiAward,
      title: 'Experiență de peste 20 de ani',
      description: 'Mii de clienți mulțumiți și mii de mașini reparate cu succes',
      delay: 0,
    },
    {
      icon: FiTool,
      title: 'Echipamente moderne',
      description: 'Tehnologie de ultimă generație pentru diagnostic și reparații precise',
      delay: 0.1,
    },
    {
      icon: FiShield,
      title: 'Garanție pe lucrare',
      description: 'Toate serviciile noastre beneficiază de garanție completă',
      delay: 0.2,
    },
    {
      icon: FiClock,
      title: 'Rapiditate',
      description: 'Rezolvăm majoritatea problemelor în aceeași zi',
      delay: 0.3,
    },
    {
      icon: FiUsers,
      title: 'Echipă profesionistă',
      description: 'Mecanici certificați cu experiență vastă în domeniu',
      delay: 0.4,
    },
    {
      icon: FiTrendingUp,
      title: 'Prețuri corecte',
      description: 'Transparență totală, fără surprize neplăcute',
      delay: 0.5,
    },
  ]

  return (
    <section ref={ref} className="py-20 bg-gray-100/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-premium-black">De ce</span>{' '}
              <span className="text-premium-blue">să ne alegi</span>
            </h2>
            <p className="text-premium-black/70 text-lg max-w-2xl mx-auto">
            Calitate, profesionalism și experiență în fiecare lucrare
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: feature.delay,
                  type: 'spring',
                  stiffness: 100,
                }}
                className="group"
              >
                <div className="bg-white border border-gray-200 rounded-xl p-6 hover:border-premium-blue/50 hover:shadow-lg transition-all duration-300 h-full">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-16 h-16 bg-premium-blue/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-premium-blue/30 transition-colors"
                  >
                    <Icon className="text-premium-blue text-3xl" />
                  </motion.div>

                  <h3 className="text-xl font-bold text-premium-black mb-3 group-hover:text-premium-blue transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-premium-black/70 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Animated underline */}
                  <motion.div
                    className="mt-4 h-0.5 bg-premium-blue"
                    initial={{ width: 0 }}
                    animate={inView ? { width: '100%' } : {}}
                    transition={{
                      duration: 0.8,
                      delay: feature.delay + 0.3,
                    }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyUs

