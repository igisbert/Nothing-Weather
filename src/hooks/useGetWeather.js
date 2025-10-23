import { useEffect, useState, useRef } from 'react'
import {
  API_BASE_URL_CURRENT_WEATHER,
  API_BASE_URL_GET_LOCATION
} from '../constants/constants'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

export function useGetWeather () {
  const [city, setCity] = useState(null)
  const [weather, setWeather] = useState({
    code: null,
    temp: null,
    tempMin: null,
    tempMax: null,
    tempFeelsLike: null,
    humidity: null,
    windSpeed: null,
    windDirection: null,
    isDay: null,
    name: null,
    description: null
  })
  const [apiError, setApiError] = useState(null)
  const hasCorrectSearch = useRef(false)

  useEffect(() => {
    if (!city) return

    const fetchWeatherData = async () => {
      try {
        const location = await fetch(
          `${API_BASE_URL_GET_LOCATION}${city}&limit=1&appid=${API_KEY}`
        )

        if (!location.ok) {
          const error = new Error(
            'Error al conectar con el servicio de ubicación'
          )
          error.type = 'LOCATION_API_ERROR'
          error.status = location.status
          throw error
        }

        const locationData = await location.json()
        console.log('City Data:', locationData)

        if (!locationData.length) {
          const error = new Error('Error al obtener la ubicación')
          error.type = 'GET_LOCATION_ERROR'
          error.status = location.status
          throw error
        }

        const lat = locationData[0].lat
        const lon = locationData[0].lon

        const cityName = locationData[0].local_names.es || locationData[0].name

        const weather = await fetch(
          `${API_BASE_URL_CURRENT_WEATHER}?lat=${lat}&lon=${lon}&appid=${API_KEY}&lang=es&units=metric`
        )
        if (!weather.ok) {
          const error = new Error('Error al conectar con el servicio de clima')
          error.type = 'WEATHER_API_ERROR'
          error.status = location.status
          throw error
        }
        const weatherData = await weather.json()
        console.log('Current Weather:', weatherData)
        const isDaytime =
          weatherData.dt > weatherData.sys.sunrise &&
          weatherData.dt < weatherData.sys.sunset
        setWeather({
          code: weatherData.weather[0].id,
          temp: weatherData.main.temp,
          tempMin: weatherData.main.temp_min,
          tempMax: weatherData.main.temp_max,
          tempFeelsLike: weatherData.main.feels_like,
          humidity: weatherData.main.humidity,
          windSpeed: weatherData.wind.speed,
          windDirection: weatherData.wind.deg,
          isDay: isDaytime,
          name: weatherData.name || cityName,
          description: weatherData.weather[0].description
        })
        setApiError(null)
        hasCorrectSearch.current = true
      } catch (error) {
        switch (error.type) {
          case 'LOCATION_API_ERROR':
            setApiError('Ciudad no encontrada.')
            break
          case 'GET_LOCATION_ERROR':
            setApiError('Error al obtener la ubicación.')
            break
          case 'WEATHER_API_ERROR':
            setApiError('Error al conectar con el servicio de clima.')
            break
          default:
            setApiError('Ha ocurrido un error.')
        }
      }
    }

    fetchWeatherData()
  }, [city])

  return { weather, setCity, apiError, hasCorrectSearch, setApiError }
}
