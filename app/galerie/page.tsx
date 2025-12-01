'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'

export default function Galerie() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [ref] = useInView({ triggerOnce: true, threshold: 0.1 })

  // Placeholder images - în producție, înlocuiește cu imagini reale
  // Folosim ID-uri Unsplash pentru imagini de service auto/mașini
  const unsplashPhotoIds = [
    '1486262715619-67b85e0b08d3',
    '1486262715619-67b85e0b08d4',
    '1486262715619-67b85e0b08d5',
    '1486262715619-67b85e0b08d6',
    '1486262715619-67b85e0b08d7',
    '1486262715619-67b85e0b08d8',
    '1486262715619-67b85e0b08d9',
    '1486262715619-67b85e0b08da',
    '1486262715619-67b85e0b08db',
    '1486262715619-67b85e0b08dc',
    '1486262715619-67b85e0b08dd',
    '1486262715619-67b85e0b08de',
  ]
  
  const images = unsplashPhotoIds.map((photoId, i) => ({
    id: i + 1,
    src: `https://images.unsplash.com/photo-${photoId}?w=800&h=600&fit=crop`,
    alt: `Autoservice Militari - Imagine ${i + 1}`,
    title: `Service Auto - ${i + 1}`,
  }))

  const openLightbox = (index: number) => {
    setSelectedImage(index)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % images.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + images.length) % images.length)
    }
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
              <span className="text-premium-black">Galerie</span>{' '}
              <span className="text-premium-blue">foto</span>
            </h1>
            <p className="text-xl text-premium-black/80 leading-relaxed">
              Descoperă spațiile noastre, echipamentele și echipa care lucrează pentru mașina ta
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section ref={ref} className="py-20 bg-gray-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-xl cursor-pointer bg-premium-dark border border-premium-white/10 hover:border-premium-blue/50 transition-all"
                onClick={() => openLightbox(index)}
              >
                <div className="aspect-w-16 aspect-h-12 w-full h-64 overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-premium-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-premium-white font-semibold">{image.title}</h3>
                  </div>
                </div>
                <div className="absolute inset-0 bg-premium-blue/0 group-hover:bg-premium-blue/10 transition-colors"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-premium-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-premium-white hover:text-premium-blue transition-colors z-10"
            aria-label="Închide"
          >
            <FiX size={32} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              prevImage()
            }}
            className="absolute left-4 text-premium-white hover:text-premium-blue transition-colors z-10"
            aria-label="Imaginea anterioară"
          >
            <FiChevronLeft size={32} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              nextImage()
            }}
            className="absolute right-4 text-premium-white hover:text-premium-blue transition-colors z-10"
            aria-label="Imaginea următoare"
          >
            <FiChevronRight size={32} />
          </button>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl max-h-full"
          >
            <img
              src={images[selectedImage].src}
              alt={images[selectedImage].alt}
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
            />
            <p className="text-center text-premium-white mt-4">
              {images[selectedImage].title} ({selectedImage + 1} / {images.length})
            </p>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

