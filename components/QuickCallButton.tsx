'use client'

import { motion } from 'framer-motion'
import { FiPhone } from 'react-icons/fi'

const QuickCallButton = () => {
  return (
    <motion.a
      href="tel:0724191168"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 bg-premium-blue text-white rounded-full p-5 shadow-2xl hover:bg-blue-600 transition-all glow-blue-hover group"
      aria-label="Programare rapidă telefonică"
    >
      <FiPhone className="w-6 h-6" />
      <span className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-premium-blue text-white text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Sună acum: 0724 191 168
      </span>
    </motion.a>
  )
}

export default QuickCallButton

