'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiMapPin, FiPhone, FiMail, FiFacebook, FiSend, FiCheckCircle } from 'react-icons/fi'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [ref] = useInView({ triggerOnce: true, threshold: 0.1 })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the form data to your backend
    // For now, we'll just show a success message
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', phone: '', message: '' })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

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
              <span className="text-premium-black">Contactează</span>{' '}
              <span className="text-premium-blue">ne</span>
            </h1>
            <p className="text-xl text-premium-black/80 leading-relaxed">
              Suntem aici pentru tine. Contactează-ne pentru orice întrebare sau programează o consultație
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section ref={ref} className="py-20 bg-gray-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-premium-white mb-8">
                Informații de contact
              </h2>

              <div className="space-y-6 mb-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-premium-blue/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FiMapPin className="text-premium-blue text-xl" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-premium-white mb-1">Adresă</h3>
                    <p className="text-premium-white/70">
                      Strada Ion Manolescu 3<br />
                      București 077042
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-premium-blue/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FiPhone className="text-premium-blue text-xl" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-premium-white mb-1">Telefon</h3>
                    <a
                      href="tel:0724191168"
                      className="text-premium-blue hover:text-premium-blue/80 transition-colors text-lg font-semibold"
                    >
                      0724 191 168
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-premium-blue/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FiFacebook className="text-premium-blue text-xl" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-premium-white mb-1">Facebook</h3>
                    <a
                      href="https://www.facebook.com/p/Autoservice-Militari-100087515594377/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-premium-blue hover:text-premium-blue/80 transition-colors"
                    >
                      Autoservice Militari
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-premium-dark border border-premium-white/10 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-premium-white mb-4">Program</h3>
                <ul className="space-y-2 text-premium-white/70">
                  <li className="flex justify-between">
                    <span>Luni - Vineri:</span>
                    <span className="text-premium-blue font-semibold">08:00 - 18:00</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sâmbătă:</span>
                    <span className="text-premium-blue font-semibold">09:00 - 14:00</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Duminică:</span>
                    <span>Închis</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-premium-dark border border-premium-white/10 rounded-xl p-8">
                <h2 className="text-3xl font-bold text-premium-white mb-6">
                  Trimite un mesaj
                </h2>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <FiCheckCircle className="text-premium-blue text-6xl mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-premium-white mb-2">
                      Mesaj trimis!
                    </h3>
                    <p className="text-premium-white/70">
                      Vom reveni la tine în cel mai scurt timp.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-premium-white/80 mb-2"
                      >
                        Nume complet *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-premium-black border border-premium-white/10 rounded-lg text-premium-white placeholder-premium-white/40 focus:outline-none focus:border-premium-blue transition-colors"
                        placeholder="Introdu numele tău"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-premium-white/80 mb-2"
                      >
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-premium-black border border-premium-white/10 rounded-lg text-premium-white placeholder-premium-white/40 focus:outline-none focus:border-premium-blue transition-colors"
                        placeholder="email@example.com"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-premium-white/80 mb-2"
                      >
                        Telefon *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-premium-black border border-premium-white/10 rounded-lg text-premium-white placeholder-premium-white/40 focus:outline-none focus:border-premium-blue transition-colors"
                        placeholder="0724 123 456"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-premium-white/80 mb-2"
                      >
                        Mesaj *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-premium-black border border-premium-white/10 rounded-lg text-premium-white placeholder-premium-white/40 focus:outline-none focus:border-premium-blue transition-colors resize-none"
                        placeholder="Descrie problema sau întrebarea ta..."
                      />
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full px-8 py-4 bg-premium-blue text-white rounded-lg font-bold text-lg hover:bg-opacity-90 transition-all glow-blue-hover flex items-center justify-center space-x-2"
                    >
                      <span>Trimite mesaj</span>
                      <FiSend />
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-premium-white mb-4">
              Ne găsești aici
            </h2>
            <p className="text-premium-white/70">
              Strada Ion Manolescu 3, București 077042
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-xl overflow-hidden shadow-2xl border border-premium-white/10"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2849.050812703084!2d26.01954097687963!3d44.43211990170495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b2012db2e927f9%3A0x124d0fd1e77936d9!2sAutoservice%20Militari%20service%20auto%20SECTORUL%206!5e0!3m2!1sen!2sro!4v1764577433455!5m2!1sen!2sro"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </motion.div>
        </div>
      </section>
    </div>
  )
}

