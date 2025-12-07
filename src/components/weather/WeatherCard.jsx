import React, { useContext } from 'react'
import { motion } from 'framer-motion'
import { WeatherContext } from '@/context/WeatherContext'
import { WeatherIcon } from './WeatherIcon'
import { getWeatherDescription } from '@/utils/weather'

export const WeatherCard = () => {
  const context = useContext(WeatherContext)
  
  if (!context) {
    throw new Error('WeatherCard must be used within WeatherProvider')
  }

  const { location, weatherData } = context

  if (!weatherData?.current) {
    return null
  }

  const current = weatherData.current
  const weatherCode = current.weather_code || 0
  const description = getWeatherDescription(weatherCode)
  const temp = Math.round(current.temperature_2m)
  const feelsLike = Math.round(current.apparent_temperature)
  const humidity = current.relative_humidity_2m
  const windSpeed = Math.round(current.wind_speed_10m * 3.6)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card rounded-3xl p-8 max-w-2xl mx-auto mb-8"
    >
      <div className="text-center mb-6">
        <h1 className="text-white text-4xl font-bold mb-2">{location?.name}</h1>
        <p className="text-white/60">{location?.country}</p>
      </div>

      <div className="flex items-center justify-center gap-8 mb-8">
        <div className="text-center">
          <WeatherIcon weatherCode={weatherCode} size={80} />
          <p className="text-white/70 text-sm mt-2">{description}</p>
        </div>
        <div>
          <div className="text-6xl font-bold text-white">{temp}°C</div>
          <p className="text-white/60">Feels like {feelsLike}°C</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-8">
        <div className="bg-white/10 rounded-lg p-4">
          <p className="text-white/60 text-sm mb-1">Humidity</p>
          <p className="text-white text-2xl font-semibold">{humidity}%</p>
        </div>
        <div className="bg-white/10 rounded-lg p-4">
          <p className="text-white/60 text-sm mb-1">Wind Speed</p>
          <p className="text-white text-2xl font-semibold">{windSpeed} km/h</p>
        </div>
      </div>
    </motion.div>
  )
}