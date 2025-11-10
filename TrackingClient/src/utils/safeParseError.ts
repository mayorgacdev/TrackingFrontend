export async function safeParseError(response: Response): Promise<string> {
  const raw = await response.text()
  if (!raw) {
    return ''
  }
  try {
    const data = JSON.parse(raw)
    if (typeof data === 'string') {
      return data
    }
    if (typeof data?.message === 'string') {
      return data.message
    }
    if (data?.errors) {
      const firstError = Object.values(data.errors as Record<string, unknown[]>)[0]
      if (Array.isArray(firstError) && typeof firstError[0] === 'string') {
        return firstError[0]
      }
    }
  } catch (error) {
    return raw
  }
  return raw
}
