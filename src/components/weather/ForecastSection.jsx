import React, { useContext } from 'react'
import { motion } from 'framer-motion'
import { WeatherContext } from '@/context/WeatherContext'
import { ForecastCard } from './ForecastCard'

export const ForecastSection = () => {
  const context = useContext(WeatherContext)
  
  if (!context) {
    throw new Error('ForecastSection must be used within WeatherProvider')
  }

  const { weatherData } = context

  if (!weatherData?.daily?.time) return null

  // Rebuild daily forecast into array form
  const forecasts = weatherData.daily.time.map((_, i) => ({
    dt: weatherData.daily.time[i],
    temp: {
      min: weatherData.daily.temperature_2m_min[i],
      max: weatherData.daily.temperature_2m_max[i],
      day: weatherData.daily.temperature_2m_max[i],
    },
    pop: weatherData.daily.precipitation_sum?.[i] ?? 0,
    weather: [{ id: weatherData.daily.weather_code?.[i] ?? 800 }],
  })).slice(0, 7)

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-4xl mx-auto mt-8">
      <h2 className="text-white text-xl font-semibold mb-4">7-Day Forecast</h2>
      <div className="overflow-x-auto forecast-scroll pb-4">
        <div className="flex gap-4 min-w-max">
          {forecasts.map((f, i) => (
            <ForecastCard key={i} forecast={f} index={i} />
          ))}
        </div>
      </div>
    </motion.div>
  )
}