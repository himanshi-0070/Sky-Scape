export const getWeatherDescription = (weatherCode) => {
  const descriptions = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Foggy',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    71: 'Slight snow',
    73: 'Moderate snow',
    75: 'Heavy snow',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail'
  }
  return descriptions[weatherCode] || 'Unknown'
}

export const getWeatherIcon = (weatherCode) => {
  if (weatherCode === 0) return '☀️'
  if (weatherCode === 1 || weatherCode === 2) return '⛅'
  if (weatherCode === 3) return '☁️'
  if (weatherCode === 45 || weatherCode === 48) return '🌫️'
  if (weatherCode >= 51 && weatherCode <= 67) return '🌧️'
  if (weatherCode >= 71 && weatherCode <= 86) return '❄️'
  if (weatherCode >= 80 && weatherCode <= 82) return '⛈️'
  if (weatherCode >= 95 && weatherCode <= 99) return '⛈️'
  return '🌡️'
}