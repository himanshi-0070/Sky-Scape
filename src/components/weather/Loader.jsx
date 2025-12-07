import React from 'react'
import { motion } from 'framer-motion'
import { Cloud } from 'lucide-react'

export const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <Cloud className="w-16 h-16 text-blue-400" />
      </motion.div>
      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-white/70 mt-4 text-sm"
      >
        Loading weather data...
      </motion.p>
    </div>
  )
}