'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiMail, FiFacebook, FiTool } from 'react-icons/fi'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-premium-black mt-20">
      {/* Linie roșie accent în partea de sus */}
      <div className="h-1 bg-gradient-to-r from-transparent via-premium-blue to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Despre */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <FiTool className="text-premium-blue text-2xl" />
              <h3 className="text-xl font-bold text-premium-white">Autoservice Militari</h3>
            </div>
            <p className="text-premium-white/70 text-sm leading-relaxed">
              Service auto profesional în București Sector 6. Experiență, calitate și profesionalism pentru mașina ta.
            </p>
          </motion.div>

          {/* Link-uri rapide */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold text-premium-white mb-4">Link-uri rapide</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-premium-white/70 hover:text-premium-blue transition-colors text-sm">
                  Acasă
                </Link>
              </li>
              <li>
                <Link href="/despre-noi" className="text-premium-white/70 hover:text-premium-blue transition-colors text-sm">
                  Despre noi
                </Link>
              </li>
              <li>
                <Link href="/servicii" className="text-premium-white/70 hover:text-premium-blue transition-colors text-sm">
                  Servicii
                </Link>
              </li>
              <li>
                <Link href="/galerie" className="text-premium-white/70 hover:text-premium-blue transition-colors text-sm">
                  Galerie
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-premium-white/70 hover:text-premium-blue transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold text-premium-white mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <FiMapPin className="text-premium-blue mt-1 flex-shrink-0" />
                <span className="text-premium-white/70 text-sm">
                  Strada Ion Manolescu 3<br />
                  București 077042
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <FiPhone className="text-premium-blue flex-shrink-0" />
                <a
                  href="tel:0724191168"
                  className="text-premium-white/70 hover:text-premium-blue transition-colors text-sm"
                >
                  0724 191 168
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <FiFacebook className="text-premium-blue flex-shrink-0" />
                <a
                  href="https://www.facebook.com/p/Autoservice-Militari-100087515594377/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-premium-white/70 hover:text-premium-blue transition-colors text-sm"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Program */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold text-premium-white mb-4">Program</h4>
            <ul className="space-y-2 text-premium-white/70 text-sm">
              <li className="flex justify-between">
                <span>Luni - Vineri:</span>
                <span className="text-premium-blue">08:00 - 18:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sâmbătă:</span>
                <span className="text-premium-blue">09:00 - 14:00</span>
              </li>
              <li className="flex justify-between">
                <span>Duminică:</span>
                <span>Închis</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-premium-white/10">
          <p className="text-center text-premium-white/50 text-sm">
            © {currentYear} Autoservice Militari. Toate drepturile rezervate.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

