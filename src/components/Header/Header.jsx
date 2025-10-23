/* eslint-disable react/prop-types */
import style from './Header.module.css'

function Header ({ hasCorrectSearch }) {
  const needsHide = hasCorrectSearch.current

  return (
    <header className={needsHide ? style.hide : ''}>
      <h1 className={style.title}>Nothing Weather</h1>
    </header>
  )
}

export default Header
