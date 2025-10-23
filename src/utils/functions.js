export function handleSubmit (e, setCity) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const search = formData.get('search')

  setCity(search)
}
