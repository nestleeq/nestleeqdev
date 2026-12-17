export function errorMessage(err: unknown): string {
  const error = err as {
    data?: { statusMessage?: string; message?: string }
    statusMessage?: string
    message?: string
  }
  return (
    error?.data?.statusMessage ||
    error?.data?.message ||
    error?.statusMessage ||
    error?.message ||
    'Bir şeyler ters gitti, tekrar dene.'
  )
}
