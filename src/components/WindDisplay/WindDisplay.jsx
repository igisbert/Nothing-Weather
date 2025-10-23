/* eslint-disable react/prop-types */
import style from './WindDisplay.module.css'

function WindDisplay ({ windSpeed, windDirection }) {
  const formattedWindSpeed = Math.round(windSpeed)
  return (
    <div className={style.windDisplay}>
      <h3>Viento</h3>

      <div className={style.indicatorContainer}>
        <p className={style.cardinalPoint}>N</p>
        <div className={style.indicator} style={{ transform: `rotate(${windDirection}deg)` }}>
          <div className={style.arrow} />
        </div>

        <p className={style.cardinalPoint}>S</p>
      </div>

      <span>{formattedWindSpeed} km/h</span>
    </div>
  )
}

export default WindDisplay
