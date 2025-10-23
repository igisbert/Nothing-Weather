/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react'
import style from './ErrorNotification.module.css'
import { ERROR_NOTIFICATION_TIMEOUT } from '../../constants/constants'

function ErrorNotification ({ error, setApiError }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)

    const timeout = setTimeout(() => {
      setIsVisible(false)
      setApiError(null)
    }, ERROR_NOTIFICATION_TIMEOUT - 500)

    return () => {
      clearTimeout(timeout)
      setIsVisible(false)
    }
  }, [setApiError])

  return (
    <div className={`${style.errorNotification} ${!isVisible ? style.hide : ''}`}>
      <span>{error}</span>
    </div>
  )
}

export default ErrorNotification
