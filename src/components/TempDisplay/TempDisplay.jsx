/* eslint-disable react/prop-types */
import style from './TempDisplay.module.css'
function TempDisplay ({ temp, tempMin, tempMax }) {
  const formattedTemp = Math.round(temp)
  const formattedMax = Math.round(tempMax)
  const formattedMin = Math.round(tempMin)

  return (
    <div className={style.tempDisplay}>
      <span>{formattedTemp}°C</span>
      <div className={style.minMaxDisplay}>
        <span>Min: {formattedMin}°C</span>
        <span>Max: {formattedMax}°C</span>
      </div>
    </div>
  )
}

export default TempDisplay
