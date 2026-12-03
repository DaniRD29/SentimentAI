export class SentimentApiError extends Error {
  constructor(message, code = 'API_ERROR') {
    super(message)
    this.name = 'SentimentApiError'
    this.code = code
  }
}

export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

/**
 * Envía el texto al backend FastAPI y devuelve:
 * { emotion, confidence, probabilities, timestamp }
 * con confidence y probabilities expresadas en porcentaje (0-100).
 */
export async function analyzeSentiment(text) {
  let response

  try {
    response = await fetch(`${API_URL}/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    })
  } catch {
    throw new SentimentApiError(
      'No se pudo conectar con el servicio de análisis. Verifica que el backend esté en ejecución.',
      'NETWORK_ERROR',
    )
  }

  if (!response.ok) {
    let detail = ''

    try {
      const data = await response.json()
      if (typeof data?.detail === 'string') detail = data.detail
    } catch {
      detail = ''
    }

    throw new SentimentApiError(detail || `La API respondió con estado ${response.status}.`)
  }

  return response.json()
}
