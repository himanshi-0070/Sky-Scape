import React from 'react'
import { motion } from 'framer-motion'
import { WeatherIcon } from './WeatherIcon'
import { getWeatherDescription } from '@/utils/weather'

export const ForecastCard = ({ forecast, index }) => {
  const date = new Date(forecast.dt).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  })

  const weatherCode = forecast.weather?.[0]?.id || 800
  const description = getWeatherDescription(weatherCode)
  const minTemp = Math.round(forecast.temp?.min || 0)
  const maxTemp = Math.round(forecast.temp?.max || 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-card rounded-2xl p-4 min-w-max text-center hover:scale-105 transition-transform"
    >
      <p className="text-white/70 text-sm font-medium mb-2">{date}</p>
      <div className="my-4">
        <WeatherIcon weatherCode={weatherCode} size={40} />
      </div>
      <p className="text-white/60 text-xs mb-3">{description}</p>
      <div className="flex gap-2 justify-center">
        <span className="text-white font-semibold">{maxTemp}°</span>
        <span className="text-white/50">{minTemp}°</span>
      </div>
      {forecast.pop > 0 && (
        <p className="text-blue-400 text-xs mt-2">💧 {Math.round(forecast.pop)}mm</p>
      )}
    </motion.div>
  )
}