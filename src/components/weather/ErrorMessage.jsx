import React from 'react'
import { motion } from 'framer-motion'
import { AlertCircle } from 'lucide-react'

export const ErrorMessage = ({ message, onDismiss }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 flex items-center gap-3"
    >
      <AlertCircle className="w-5 h-5 text-red-400" />
      <p className="text-white/90 flex-1">{message}</p>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-red-400 hover:text-red-300 transition-colors"
        >
          ✕
        </button>
      )}
    </motion.div>
  )
}