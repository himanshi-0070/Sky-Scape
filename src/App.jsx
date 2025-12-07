import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { WeatherProvider } from './context/WeatherContext'
import Index from './pages/Index'
import NotFound from './pages/NotFound'
import './App.css'

function App() {
  return (
    <Router>
      <WeatherProvider>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </WeatherProvider>
    </Router>
  )
}

export default App