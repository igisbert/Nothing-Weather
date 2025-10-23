/* eslint-disable react/prop-types */
import style from './HumidityDisplay.module.css'
function HumidityDisplay ({ humidity }) {
  const formattedHumidity = Math.round(humidity)
  return (
    <div className={style.humidityDisplay}>
      <h3>Humedad</h3>
      <div className={style.display}>
        <div style={{ width: `${formattedHumidity}%` }} className={style.indicator} />
      </div>
      <span>{formattedHumidity}%</span>
    </div>
  )
}

export default HumidityDisplay
