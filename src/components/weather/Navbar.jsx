import React from 'react'
import { Cloud } from 'lucide-react'
import NavLink from '@/components/NavLink'

export const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/5 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Cloud className="w-6 h-6 text-blue-400" />
          <span className="text-white font-bold text-lg">Skyscape</span>
        </div>
        <div className="flex gap-6">
          <NavLink to="/" className="text-white/70 hover:text-white transition-colors">
            Weather
          </NavLink>
          <a href="#" className="text-white/70 hover:text-white transition-colors">
            About
          </a>
        </div>
      </div>
    </nav>
  )
}