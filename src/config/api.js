export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_WEATHER_API_URL || 'https://api.open-meteo.com/v1',
  ENDPOINTS: {
    FORECAST: '/forecast',
    GEOCODING: 'https://geocoding-api.open-meteo.com/v1/search'
  }
}

export const fetchWeatherData = async (latitude, longitude) => {
  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
    hourly: 'temperature_2m,weather_code',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum',
    timezone: 'auto'
  })
  
  const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.FORECAST}?${params}`)
  if (!response.ok) throw new Error('Failed to fetch weather data')
  return response.json()
}

export const geocodeLocation = async (query) => {
  const params = new URLSearchParams({
    name: query,
    count: '10',
    language: 'en',
    format: 'json'
  })
  
  const response = await fetch(`${API_CONFIG.ENDPOINTS.GEOCODING}?${params}`)
  if (!response.ok) throw new Error('Failed to geocode location')
  return response.json()
}