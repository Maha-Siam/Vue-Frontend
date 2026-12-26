export function errorMessage(error) {
  const errors = error.response?.data?.errors

  return (
    (errors && Object.values(errors)[0]?.[0]) ||
    error.response?.data?.message ||
    'تعذر الاتصال بالخادم، حاول مرة أخرى.'
  )
}
