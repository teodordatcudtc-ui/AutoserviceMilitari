'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import ServiceCard from '@/components/ServiceCard'
import {
  FiZap,
  FiSettings,
  FiTool,
  FiWind,
  FiDroplet,
  FiShield,
  FiBattery,
  FiActivity,
  FiPhone,
} from 'react-icons/fi'

export default function Servicii() {
  const [ref] = useInView({ triggerOnce: true, threshold: 0.1 })

  const allServices = [
    {
      id: 'diagnostic',
      title: 'Diagnostic Auto Complet',
      description: 'Diagnostic electronic complet cu echipamente moderne pentru identificarea precisă a tuturor problemelor. Scanare ECU, verificare sisteme, raport detaliat.',
      icon: FiZap,
      details: [
        'Scanare computer de bord',
        'Verificare sisteme electronice',
        'Diagnostic motor și transmisie',
        'Testare sisteme de siguranță',
        'Raport complet cu recomandări',
      ],
    },
    {
      id: 'reparatii',
      title: 'Reparații Motor',
      description: 'Reparații complete motor, de la schimburi simple până la reparații majore. Experiență vastă în toate mărcile auto.',
      icon: FiSettings,
      details: [
        'Reparații motor complet',
        'Schimb distribuție',
        'Reparații transmisie',
        'Reparații turbină',
        'Reparații sistem de răcire',
      ],
    },
    {
      id: 'intretinere',
      title: 'Întreținere Periodică',
      description: 'Service periodic complet pentru menținerea mașinii în stare optimă. Schimb ulei, filtre și verificări generale.',
      icon: FiTool,
      details: [
        'Schimb ulei și filtru ulei',
        'Schimb filtru aer',
        'Schimb filtru habitaclu',
        'Verificare generală',
        'Reglaje și ajustări',
      ],
    },
    {
      id: 'ac',
      title: 'Aer Condiționat',
      description: 'Servicii complete pentru sistemul de aer condiționat: încărcare, curățare, dezinfectare și reparații.',
      icon: FiWind,
      details: [
        'Încărcare freon',
        'Curățare și dezinfectare',
        'Reparații compresor',
        'Schimb filtru habitaclu',
        'Verificare sistem complet',
      ],
    },
    {
      id: 'lichide',
      title: 'Lichide Auto',
      description: 'Schimb și completare toate lichidele auto: frână, răcire, direcție, transmisie, parbriz.',
      icon: FiDroplet,
      details: [
        'Schimb lichid frână',
        'Schimb lichid răcire',
        'Schimb lichid direcție',
        'Schimb lichid transmisie',
        'Completare lichid parbriz',
      ],
    },
    {
      id: 'itp',
      title: 'Pregătire ITP & RAR',
      description: 'Pregătire completă pentru ITP și RAR. Verificări și ajustări pentru trecerea cu succes a inspecțiilor.',
      icon: FiShield,
      details: [
        'Verificare pre-ITP',
        'Ajustare faruri',
        'Verificare emisii',
        'Verificare frâne',
        'Asistență pentru RAR',
      ],
    },
    {
      id: 'frane',
      title: 'Sistem Frâne',
      description: 'Reparații și întreținere sistem frâne: schimb plăcuțe, discuri, lichid frână, verificare ABS.',
      icon: FiActivity,
      details: [
        'Schimb plăcuțe frână',
        'Schimb discuri frână',
        'Reparații etrieri',
        'Verificare ABS',
        'Schimb lichid frână',
      ],
    },
    {
      id: 'baterie',
      title: 'Baterie & Electric',
      description: 'Servicii pentru sistemul electric: schimb baterie, verificare alternator, reparații instalație electrică.',
      icon: FiBattery,
      details: [
        'Schimb baterie',
        'Verificare alternator',
        'Reparații instalație electrică',
        'Reparații starter',
        'Verificare sistem încărcare',
      ],
    },
    {
      id: 'suspensie',
      title: 'Suspensie & Direcție',
      description: 'Reparații și întreținere suspensie și direcție: schimb amortizoare, bielete, verificare geometrie.',
      icon: FiTool,
      details: [
        'Schimb amortizoare',
        'Schimb bielete',
        'Reglare geometrie',
        'Reparații direcție',
        'Verificare suspensie',
      ],
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-100 via-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-black mb-6">
              <span className="text-premium-black">Serviciile</span>{' '}
              <span className="text-premium-blue">noastre</span>
            </h1>
            <p className="text-xl text-premium-black/80 leading-relaxed">
              O gamă completă de servicii auto profesionale pentru toate nevoile mașinii tale
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section ref={ref} className="py-20 bg-gray-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="bg-white border border-premium-light rounded-xl p-6 hover:border-premium-blue/50 hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  <div className="w-16 h-16 bg-premium-blue/10 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="text-premium-blue text-3xl" />
                  </div>

                  <h3 className="text-xl font-bold text-premium-black mb-3">
                    {service.title}
                  </h3>

                  <p className="text-premium-black/70 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6 flex-grow">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start text-sm text-premium-black/70">
                        <span className="text-premium-blue mr-2">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="tel:0724191168"
                    className="w-full px-4 py-3 bg-premium-blue text-white rounded-lg font-semibold text-center hover:bg-blue-600 transition-all shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
                  >
                    <FiPhone className="text-lg" />
                    <span>Programează</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-premium-black">Ai nevoie de</span>{' '}
              <span className="text-premium-blue">ajutor?</span>
            </h2>
            <p className="text-xl text-premium-black/80 mb-8">
              Contactează-ne pentru o consultație gratuită sau programează o vizită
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
                className="px-8 py-4 border-2 border-premium-blue text-premium-blue rounded-lg font-bold text-lg hover:bg-premium-blue hover:text-white transition-all"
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

