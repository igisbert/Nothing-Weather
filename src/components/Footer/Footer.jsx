import style from './Footer.module.css'

function Footer () {
  return (
    <footer className={style.footer}>
      <p>La información metereológica proviene de <a href='https://openweathermap.org'>OpenWeatherMap</a>.</p>
    </footer>
  )
}

export default Footer
