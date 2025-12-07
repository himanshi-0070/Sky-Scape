import React from 'react'
import { motion } from 'framer-motion'
import { Cloud, CheckCircle } from 'lucide-react'

export const ApiKeySetup = ({ onKeySubmit }) => {
  React.useEffect(() => {
    // Auto-proceed since no API key is needed
    const timer = setTimeout(() => {
      onKeySubmit?.()
    }, 2000)
    return () => clearTimeout(timer)
  }, [onKeySubmit])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card rounded-3xl p-8 max-w-lg mx-auto text-center"
    >
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="inline-block mb-6"
      >
        <CheckCircle className="w-16 h-16 text-green-400" />
      </motion.div>
      
      <h2 className="text-white text-2xl font-bold mb-3">
        Ready to Go!
      </h2>
      
      <p className="text-white/70 mb-6">
        No API key needed. Using free weather data from Open-Meteo.
      </p>

      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
        className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 rounded-lg border border-green-500/50"
      >
        <Cloud className="w-5 h-5 text-green-400" />
        <span className="text-white/80 text-sm">Initializing...</span>
      </motion.div>

      <p className="text-white/50 text-xs mt-6">
        ✓ Free & unlimited requests • ✓ No registration required • ✓ Accurate global weather data
      </p>
    </motion.div>
  )
}