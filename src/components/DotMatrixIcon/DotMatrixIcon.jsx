/* eslint-disable react/prop-types */
import { getIconType, patterns } from '../../constants/constants'
import style from './DotMatrixIcon.module.css'

function DotMatrixIcon ({ weather }) {
  const iconType = getIconType(weather.code, weather.isDay)
  const pattern = patterns[iconType]

  return (
    <>
      <div className={style.grid}>
        {pattern.flat().map((value, index) => (
          <div
            key={index}
            className={value === 1 ? style.on : style.off}
          />
        ))}
      </div>
    </>
  )
}

export default DotMatrixIcon
