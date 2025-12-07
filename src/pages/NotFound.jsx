import React from 'react'
import { motion } from 'framer-motion'
import { AlertCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/weather/Navbar'

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-4 py-12 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-3xl p-8 max-w-md text-center"
        >
          <motion.div
            animate={{ bounce: [0, 10, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="inline-block mb-6"
          >
            <AlertCircle className="w-16 h-16 text-red-400" />
          </motion.div>

          <h1 className="text-white text-4xl font-bold mb-3">404</h1>
          <p className="text-white/70 text-lg mb-2">Page Not Found</p>
          <p className="text-white/50 mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>

          <Link to="/">
            <Button className="bg-blue-500 hover:bg-blue-600 text-white w-full">
              Back to Weather
            </Button>
          </Link>
        </motion.div>
      </main>
    </div>
  )
}

export default NotFound