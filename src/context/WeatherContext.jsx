import React, { createContext, useState } from 'react'

export const WeatherContext = createContext(undefined)

export const WeatherProvider = ({ children }) => {
  const [location, setLocation] = useState(null)
  const [weatherData, setWeatherData] = useState(null)
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const value = {
    location,
    setLocation,
    weatherData,
    setWeatherData,
    error,
    setError,
    isLoading,
    setIsLoading
  }

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  )
}