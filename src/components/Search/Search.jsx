/* eslint-disable react/prop-types */
import styles from './Search.module.css'
function Search ({ handleSubmit, setCity, hasCorrectSearch }) {
  const needsHide = hasCorrectSearch.current

  function onSubmit (e) {
    handleSubmit(e, setCity)
  }

  return (
    <form className={styles.form + ' ' + (needsHide ? styles.hidden : '')} onSubmit={onSubmit}>
      <input className={styles.search} name='search' type='search' placeholder='Madrid, Barcelona, Milán, Berlín, Boston...' required autoComplete='off' />
      <button className={styles.button} type='submit'>
        <span className={styles.buttonText}>Buscar</span>
        <span className={styles.buttonIcon}>
          <svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><path stroke='none' d='M0 0h24v24H0z' fill='none' /><path d='M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0' /><path d='M21 21l-6 -6' /></svg>
        </span>
      </button>
    </form>
  )
}

export default Search
