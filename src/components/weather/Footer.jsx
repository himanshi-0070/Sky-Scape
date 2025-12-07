import React from 'react'

export const Footer = () => {
  return (
    <footer className="bg-white/5 backdrop-blur-md border-t border-white/10 mt-12 py-6">
      <div className="max-w-6xl mx-auto px-4 text-center text-white/60 text-sm">
        <p>© 2025 Skyscape Weather. Weather data powered by Open-Meteo.</p>
        <p className="mt-2">Free weather service • No API key required</p>
      </div>
    </footer>
  )
}