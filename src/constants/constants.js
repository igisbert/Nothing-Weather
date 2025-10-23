export const API_BASE_URL_CURRENT_WEATHER = 'https://api.openweathermap.org/data/2.5/weather'
export const API_BASE_URL_GET_LOCATION = 'https://api.openweathermap.org/geo/1.0/direct?q='
export const ERROR_NOTIFICATION_TIMEOUT = 4000

export const WEATHER_STATES = {
  // Grupo 2xx: Thunderstorm
  200: 'THUNDERSTORM', // thunderstorm with light rain
  201: 'THUNDERSTORM', // thunderstorm with rain
  202: 'THUNDERSTORM', // thunderstorm with heavy rain
  210: 'THUNDERSTORM', // light thunderstorm
  211: 'THUNDERSTORM', // thunderstorm
  212: 'THUNDERSTORM', // heavy thunderstorm
  221: 'THUNDERSTORM', // ragged thunderstorm
  230: 'THUNDERSTORM', // thunderstorm with light drizzle
  231: 'THUNDERSTORM', // thunderstorm with drizzle
  232: 'THUNDERSTORM', // thunderstorm with heavy drizzle

  // Grupo 3xx: Drizzle
  300: 'RAIN', // light intensity drizzle
  301: 'RAIN', // drizzle
  302: 'RAIN', // heavy intensity drizzle
  310: 'RAIN', // light intensity drizzle rain
  311: 'RAIN', // drizzle rain
  312: 'RAIN', // heavy intensity drizzle rain
  313: 'RAIN', // shower rain and drizzle
  314: 'RAIN', // heavy shower rain and drizzle
  321: 'RAIN', // shower drizzle

  // Grupo 5xx: Rain
  500: 'RAIN', // light rain
  501: 'RAIN', // moderate rain
  502: 'RAIN', // heavy intensity rain
  503: 'RAIN', // very heavy rain
  504: 'RAIN', // extreme rain
  511: 'RAIN', // freezing rain
  520: 'RAIN', // light intensity shower rain
  521: 'RAIN', // shower rain
  522: 'RAIN', // heavy intensity shower rain
  531: 'RAIN', // ragged shower rain

  // Grupo 6xx: Snow
  600: 'SNOW', // light snow
  601: 'SNOW', // snow
  602: 'SNOW', // heavy snow
  611: 'SNOW', // sleet
  612: 'SNOW', // light shower sleet
  613: 'SNOW', // shower sleet
  615: 'SNOW', // light rain and snow
  616: 'SNOW', // rain and snow
  620: 'SNOW', // light shower snow
  621: 'SNOW', // shower snow
  622: 'SNOW', // heavy shower snow

  // Grupo 7xx: Atmosphere
  701: 'FOG', // mist
  711: 'FOG', // smoke
  721: 'FOG', // haze
  731: 'FOG', // sand/dust whirls
  741: 'FOG', // fog
  751: 'FOG', // sand
  761: 'FOG', // dust
  762: 'FOG', // volcanic ash
  771: 'FOG', // squalls
  781: 'FOG', // tornado

  // Grupo 800: Clear
  800: 'CLEAR', // clear sky

  // Grupo 80x: Clouds
  801: 'PARTLY_CLEAR', // few clouds: 11-25%
  802: 'PARTLY_CLEAR', // scattered clouds: 25-50%
  803: 'CLOUDS', // broken clouds: 51-84%
  804: 'CLOUDS' // overcast clouds: 85-100%
}

export const ICON_TYPES = {
  CLEAR_DAY: 'CLEAR_DAY',
  CLEAR_NIGHT: 'CLEAR_NIGHT',
  PARTLY_CLEAR_DAY: 'PARTLY_CLEAR_DAY',
  PARTLY_CLEAR_NIGHT: 'PARTLY_CLEAR_NIGHT',
  FOG_DAY: 'FOG_DAY',
  FOG_NIGHT: 'FOG_NIGHT',
  CLOUDS: 'CLOUDS',
  RAIN: 'RAIN',
  THUNDERSTORM: 'THUNDERSTORM',
  SNOW: 'SNOW'
}

export function getIconType (weatherCode, isDaytime) {
  const weatherState = WEATHER_STATES[weatherCode]

  switch (weatherState) {
    case 'CLEAR':
      return isDaytime ? ICON_TYPES.CLEAR_DAY : ICON_TYPES.CLEAR_NIGHT
    case 'PARTLY_CLEAR':
      return isDaytime ? ICON_TYPES.PARTLY_CLEAR_DAY : ICON_TYPES.PARTLY_CLEAR_NIGHT
    case 'FOG':
      return isDaytime ? ICON_TYPES.FOG_DAY : ICON_TYPES.FOG_NIGHT
    case 'CLOUDS':
    case 'RAIN':
    case 'THUNDERSTORM':
    case 'SNOW':
      return ICON_TYPES[weatherState]
    default:
      return isDaytime ? ICON_TYPES.CLEAR_DAY : ICON_TYPES.CLEAR_NIGHT // Default fallback
  }
}

export const patterns = {
  CLEAR_DAY: [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
    [0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  CLEAR_NIGHT: [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0],
    [0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  PARTLY_CLEAR_DAY: [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0],
    [0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  PARTLY_CLEAR_NIGHT: [ // todo
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 0],
    [1, 1, 1, 0, 0, 1, 0, 1, 1, 1, 1],
    [1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 0],
    [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  FOG_DAY: [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0],
    [0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1],
    [0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  FOG_NIGHT: [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 1, 0, 0, 1, 0, 1, 0, 1, 0],
    [1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1],
    [1, 1, 1, 0, 0, 1, 0, 1, 0, 1, 0],
    [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  CLOUDS: [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0],
    [0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  RAIN: [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0],
    [0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0],
    [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  THUNDERSTORM: [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  SNOW: [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0],
    [0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0],
    [0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0],
    [0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0],
    [0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ]
}
