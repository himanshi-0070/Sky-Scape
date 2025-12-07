import { useContext, useEffect } from 'react'
import { WeatherContext } from '@/context/WeatherContext'
import { fetchWeatherData, geocodeLocation } from '@/config/api'

export const useWeather = () => {
  const context = useContext(WeatherContext)
  if (!context) {
    throw new Error('useWeather must be used within WeatherProvider')
  }

  const { location, setLocation, setWeatherData, setError, isLoading, setIsLoading } = context

  const searchLocation = async (query) => {
    try {
      setIsLoading(true)
      setError(null)
      const results = await geocodeLocation(query)
      
      if (results.results && results.results.length > 0) {
        const result = results.results[0]
        setLocation({
          name: result.name,
          latitude: result.latitude,
          longitude: result.longitude,
          country: result.country
        })
      } else {
        setError('Location not found. Please try another search.')
      }
    } catch (err) {
      setError('Failed to search location. Please try again.')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchWeather = async () => {
    if (!location?.latitude || !location?.longitude) return
    
    try {
      setIsLoading(true)
      setError(null)
      const data = await fetchWeatherData(location.latitude, location.longitude)
      setWeatherData(data)
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchWeather()
  }, [location?.latitude, location?.longitude])

  return {
    location,
    searchLocation,
    weather: context.weatherData,
    isLoading,
    error: context.error
  }
}