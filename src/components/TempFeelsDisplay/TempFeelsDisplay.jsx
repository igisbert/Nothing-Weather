/* eslint-disable react/prop-types */
import style from './TempFeelsDisplay.module.css'
function TempFeelsDisplay ({ temp }) {
  const formattedTemp = Math.round(temp)

  return (
    <div className={style.tempDisplay}>
      <div className={style.textDisplay}>
        <span>Sensación</span>
        <span>térmica</span>
      </div>
      <span>{formattedTemp}°C</span>
    </div>
  )
}

export default TempFeelsDisplay
