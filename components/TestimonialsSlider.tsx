'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi'

interface Testimonial {
  name: string
  rating: number
  text: string
  car?: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Ion Popescu',
    rating: 5,
    text: 'Serviciu excelent! Am adus mașina pentru o reparație complexă și au rezolvat totul rapid și profesional. Recomand cu încredere!',
    car: 'BMW Series 3',
  },
  {
    name: 'Maria Ionescu',
    rating: 5,
    text: 'Echipa foarte competentă și prietenoasă. Prețuri corecte și lucrare de calitate. Voi reveni sigur pentru întreținere.',
    car: 'Audi A4',
  },
  {
    name: 'Alexandru Georgescu',
    rating: 5,
    text: 'Cel mai bun service din zonă! Diagnostic precis, reparații rapide și garanție pe lucrare. Mulțumesc echipei!',
    car: 'Mercedes C-Class',
  },
  {
    name: 'Elena Radu',
    rating: 5,
    text: 'Am fost impresionată de profesionalism și atenția la detalii. Mașina mea funcționează perfect după serviciul lor.',
    car: 'Volkswagen Golf',
  },
]

const TestimonialsSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  }

  const nextSlide = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1)
    setCurrentIndex(index)
  }

  return (
    <section className="py-20 bg-gradient-to-br from-gray-100/50 via-gray-50 to-gray-100/50 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-premium-blue/5 via-transparent to-premium-blue/5"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-premium-black">Ce spun</span>{' '}
              <span className="text-premium-blue">clienții noștri</span>
            </h2>
            <p className="text-premium-black/70 text-lg">
            Experiențe reale de la clienții noștri mulțumiți
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Slider Container */}
          <div className="relative h-80 overflow-hidden rounded-2xl">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="glass-effect rounded-2xl p-8 md:p-12 text-center max-w-2xl mx-auto">
                  <div className="flex justify-center mb-4">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <FiStar
                        key={i}
                        className="text-premium-blue text-2xl fill-premium-blue"
                      />
                    ))}
                  </div>

                  <p className="text-premium-black/90 text-lg md:text-xl mb-6 leading-relaxed italic">
                    "{testimonials[currentIndex].text}"
                  </p>

                  <div>
                    <p className="text-premium-black font-semibold text-lg">
                      {testimonials[currentIndex].name}
                    </p>
                    {testimonials[currentIndex].car && (
                      <p className="text-premium-black/60 text-sm mt-1">
                        {testimonials[currentIndex].car}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-premium-blue/80 hover:bg-premium-blue rounded-full flex items-center justify-center text-white z-20 transition-all"
            aria-label="Testimonial anterior"
          >
            <FiChevronLeft size={24} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-premium-blue/80 hover:bg-premium-blue rounded-full flex items-center justify-center text-white z-20 transition-all"
            aria-label="Testimonial următor"
          >
            <FiChevronRight size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-premium-blue w-8'
                    : 'bg-premium-white/30 hover:bg-premium-white/50'
                }`}
                aria-label={`Mergi la testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSlider

