import './App.css'
import Header from './components/Header/Header'
import DotMatrixIcon from './components/DotMatrixIcon/DotMatrixIcon'
import CityDisplay from './components/CityDisplay/CityDisplay'
import TempDisplay from './components/TempDisplay/TempDisplay'
import TempFeelsDisplay from './components/TempFeelsDisplay/TempFeelsDisplay'
import HumidityDisplay from './components/HumidityDisplay/HumidityDisplay'
import WindDisplay from './components/WindDisplay/WindDisplay'
import Search from './components/Search/Search'
import Footer from './components/Footer/Footer'
import ErrorNotification from './components/ErrorNotification/ErrorNotification'
import { useGetWeather } from './hooks/useGetWeather'
import { handleSubmit } from './utils/functions'

function App () {
  const { city, weather, setCity, apiError, hasCorrectSearch, setApiError } = useGetWeather()

  const dayPeriod = weather.isDay ? 'Día' : 'Noche'
  const cityName = weather.name || city

  return (
    <>
      <div className='background' />
      <Header hasCorrectSearch={hasCorrectSearch} />
      <main>
        <Search handleSubmit={handleSubmit} setCity={setCity} hasCorrectSearch={hasCorrectSearch} />

        {weather.code &&
          <section className='weather-data-display'>
            <div className='scaledown-animation'>
              <CityDisplay name={cityName} />
              <DotMatrixIcon weather={weather} />
              <span className='description'>{weather.description} / {dayPeriod}</span>
            </div>
            <div className='grid'>
              <TempDisplay temp={weather.temp} tempMin={weather.tempMin} tempMax={weather.tempMax} />
              <HumidityDisplay humidity={weather.humidity} />
              <WindDisplay windSpeed={weather.windSpeed} windDirection={weather.windDirection} />
              <TempFeelsDisplay temp={weather.tempFeelsLike} />
            </div>
            <Footer />
          </section>}
      </main>
      {apiError && <ErrorNotification error={apiError} setApiError={setApiError} />}
    </>
  )
}

export default App
