import React, { useEffect } from 'react'
import { useWeather } from '@/hooks/useWeather'
import { Navbar } from '@/components/weather/Navbar'
import { SearchBar } from '@/components/weather/SearchBar'
import { ApiKeySetup } from '@/components/weather/ApiKeySetup'
import { WeatherCard } from '@/components/weather/WeatherCard'
import { ForecastSection } from '@/components/weather/ForecastSection'
import { ErrorMessage } from '@/components/weather/ErrorMessage'
import { Loader } from '@/components/weather/Loader'
import { Footer } from '@/components/weather/Footer'

const Index = () => {
  const { location, searchLocation, weather, isLoading, error } = useWeather()
  const [showSetup, setShowSetup] = React.useState(true)
  const [dismissedError, setDismissedError] = React.useState(false)

  const handleSetupComplete = () => {
    setShowSetup(false)
  }

  const handleSearch = (query) => {
    searchLocation(query)
    setDismissedError(false)
  }

  useEffect(() => {
    // Try to get user's location on mount
    if (navigator.geolocation && !location) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          searchLocation(`${position.coords.latitude},${position.coords.longitude}`)
        },
        () => {
          // Fallback if geolocation fails
          console.log('Geolocation failed, user can search manually')
        }
      )
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-4 py-12">
        {showSetup && (
          <ApiKeySetup onKeySubmit={handleSetupComplete} />
        )}

        {!showSetup && (
          <>
            <SearchBar onSearch={handleSearch} isLoading={isLoading} />

            {!dismissedError && error && (
              <ErrorMessage 
                message={error} 
                onDismiss={() => setDismissedError(true)} 
              />
            )}

            {isLoading && !weather && <Loader />}

            {weather && location && (
              <>
                <WeatherCard />
                <ForecastSection />
              </>
            )}

            {!isLoading && !weather && !error && (
              <div className="text-center text-white/60 py-12">
                <p>Search for a city to see the weather forecast</p>
              </div>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default Index