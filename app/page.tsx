'use client'

import HeroSection from '@/components/HeroSection'
import WhyUs from '@/components/WhyUs'
import TestimonialsSlider from '@/components/TestimonialsSlider'
import ServiceCard from '@/components/ServiceCard'
import { FiSettings, FiDroplet, FiZap, FiWind, FiShield, FiTool } from 'react-icons/fi'

export default function Home() {
  const mainServices = [
    {
      title: 'Diagnostic Auto',
      description: 'Diagnostic complet cu echipamente moderne pentru identificarea precisă a problemelor',
      icon: FiZap,
      href: '/servicii#diagnostic',
    },
    {
      title: 'Reparații Motor',
      description: 'Reparații complete motor, transmisie și sisteme auxiliare',
      icon: FiSettings,
      href: '/servicii#reparatii',
    },
    {
      title: 'Întreținere',
      description: 'Service periodic, schimb ulei, filtre și verificări generale',
      icon: FiTool,
      href: '/servicii#intretinere',
    },
    {
      title: 'Aer Condiționat',
      description: 'Încărcare, curățare și reparații sistem aer condiționat',
      icon: FiWind,
      href: '/servicii#ac',
    },
    {
      title: 'Lichide Auto',
      description: 'Schimb lichide: frână, răcire, direcție, transmisie',
      icon: FiDroplet,
      href: '/servicii#lichide',
    },
    {
      title: 'ITP & RAR',
      description: 'Pregătire și verificare pentru ITP și RAR',
      icon: FiShield,
      href: '/servicii#itp',
    },
  ]

  return (
    <>
      <HeroSection />
      
      {/* Servicii principale - mutat sub hero */}
      <section className="py-20 bg-gray-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-premium-black">Serviciile</span>{' '}
              <span className="text-premium-blue">noastre</span>
            </h2>
            <p className="text-premium-black/70 text-lg max-w-2xl mx-auto">
              Soluții complete pentru toate nevoile mașinii tale
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainServices.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
                href={service.href}
                delay={index * 0.1}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/servicii"
              className="inline-block px-8 py-4 bg-premium-blue text-white rounded-lg font-bold text-lg hover:bg-opacity-90 transition-all glow-blue-hover"
            >
              Vezi toate serviciile
            </a>
          </div>
        </div>
      </section>

      <WhyUs />
      <TestimonialsSlider />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-premium-blue to-blue-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-premium-black/20"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Gata să începem?
          </h2>
          <p className="text-white/90 text-xl mb-8">
            Contactează-ne acum pentru o consultație gratuită
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:0724191168"
              className="px-8 py-4 bg-white text-premium-blue rounded-lg font-bold text-lg hover:bg-premium-white/90 transition-all"
            >
              0724 191 168
            </a>
            <a
              href="/contact"
              className="px-8 py-4 border-2 border-white text-white rounded-lg font-bold text-lg hover:bg-white hover:text-premium-blue transition-all"
            >
              Trimite mesaj
            </a>
          </div>
        </div>
      </section>

    </>
  )
}
