'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiAward, FiUsers, FiTrendingUp, FiTarget } from 'react-icons/fi'

export default function DespreNoi() {
  const [ref1, inView1] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [ref3, inView3] = useInView({ triggerOnce: true, threshold: 0.2 })

  const stats = [
    { icon: FiAward, number: '5+', label: 'Ani experiență', delay: 0 },
    { icon: FiUsers, number: '5000+', label: 'Clienți mulțumiți', delay: 0.1 },
    { icon: FiTrendingUp, number: '15000+', label: 'Mașini reparate', delay: 0.2 },
    { icon: FiTarget, number: '98%', label: 'Rata satisfacție', delay: 0.3 },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-black mb-6">
              <span className="text-premium-black">Despre</span>{' '}
              <span className="text-premium-blue">Autoservice Militari</span>
            </h1>
            <p className="text-xl text-premium-black/80 leading-relaxed">
              Peste două decenii de experiență în service auto, mii de clienți mulțumiți și mii de mașini reparate cu succes
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: stat.delay }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-premium-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="text-premium-blue text-3xl" />
                  </div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: stat.delay + 0.3 }}
                  >
                    <div className="text-4xl md:text-5xl font-black text-premium-blue mb-2">
                      {stat.number}
                    </div>
                    <div className="text-premium-black/70 text-sm font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section ref={ref1} className="py-20 bg-premium-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView1 ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-premium-white">Povestea</span>{' '}
              <span className="text-premium-blue">noastră</span>
            </h2>
            <div className="space-y-6 text-premium-white/80 text-lg leading-relaxed">
              <p>
                Autoservice Militari a fost înființat cu o viziune clară: să oferim servicii auto de cea mai înaltă calitate, 
                bazate pe experiență, profesionalism și respect pentru clienți. De peste 20 de ani, am construit o reputație 
                solidă în sectorul 6 al Bucureștiului, devenind unul dintre cele mai de încredere service-uri auto din zonă.
              </p>
              <p>
                Echipa noastră este formată din mecanici certificați, cu experiență vastă în domeniu, care abordează fiecare 
                lucrare cu atenție la detalii și dedicare. Folosim doar echipamente moderne și piese de calitate, garantând 
                că fiecare reparație este realizată la cele mai înalte standarde.
              </p>
              <p>
                Credem că un service auto de calitate nu înseamnă doar reparații tehnice, ci și o experiență completă pentru 
                client. De aceea, ne străduim să oferim transparență totală, comunicare clară și prețuri corecte, fără surprize 
                neplăcute.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={ref2} className="py-20 bg-gray-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView2 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-premium-blue">Valorile</span>{' '}
              <span className="text-premium-black">noastre</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: 'Calitate',
                description: 'Nu compromitem niciodată calitatea. Fiecare lucrare este realizată cu cea mai mare atenție la detalii și folosind doar piese și materiale de calitate superioară.',
              },
              {
                title: 'Profesionalism',
                description: 'Echipa noastră este formată din profesioniști certificați, care respectă cele mai înalte standarde ale industriei auto.',
              },
              {
                title: 'Transparență',
                description: 'Comunicăm clar cu clienții noștri despre ce trebuie reparat, cât costă și cât durează. Fără surprize, fără costuri ascunse.',
              },
              {
                title: 'Rapiditate',
                description: 'Înțelegem că timpul tău este valoros. De aceea, ne străduim să rezolvăm majoritatea problemelor în aceeași zi.',
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-premium-black border border-premium-white/10 rounded-xl p-6 hover:border-premium-blue/50 transition-all"
              >
                <h3 className="text-2xl font-bold text-premium-blue mb-4">{value.title}</h3>
                <p className="text-premium-white/70 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ref3} className="py-20 bg-premium-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView3 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-premium-white">Alătură-te</span>{' '}
              <span className="text-premium-blue">familiei noastre</span>
            </h2>
            <p className="text-xl text-premium-white/80 mb-8">
              Contactează-ne astăzi și descoperă diferența Autoservice Militari
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:0724191168"
                className="px-8 py-4 bg-premium-blue text-white rounded-lg font-bold text-lg hover:bg-opacity-90 transition-all glow-blue-hover"
              >
                0724 191 168
              </a>
              <a
                href="/contact"
                className="px-8 py-4 border-2 border-premium-white text-premium-white rounded-lg font-bold text-lg hover:bg-premium-white hover:text-premium-black transition-all"
              >
                Trimite mesaj
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

