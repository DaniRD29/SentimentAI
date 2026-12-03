import { useCallback, useRef, useState } from 'react'
import { analyzeSentiment, SentimentApiError } from '../services/sentimentApi'

export const ANALYSIS_STATUS = {
  IDLE: 'idle',
  ANALYZING: 'analyzing',
  ERROR: 'error',
  SUCCESS: 'success',
}

export function useSentimentAnalysis() {
  const [status, setStatus] = useState(ANALYSIS_STATUS.IDLE)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [history, setHistory] = useState([])
  const requestId = useRef(0)

  const analyze = useCallback(async (text) => {
    const currentRequest = requestId.current + 1
    requestId.current = currentRequest

    setStatus(ANALYSIS_STATUS.ANALYZING)
    setError(null)
    setResult(null)

    try {
      const data = await analyzeSentiment(text)
      if (requestId.current !== currentRequest) return

      setResult(data)
      setStatus(ANALYSIS_STATUS.SUCCESS)
      setHistory((previous) => [
        {
          id: `${Date.now()}-${previous.length}`,
          phrase: text,
          emotion: data.emotion,
          confidence: data.confidence,
          timestamp: data.timestamp ?? new Date().toISOString(),
        },
        ...previous,
      ])
    } catch (err) {
      if (requestId.current !== currentRequest) return

      setStatus(ANALYSIS_STATUS.ERROR)
      setError(
        err instanceof SentimentApiError
          ? err.message
          : 'No se pudo procesar el análisis. Inténtalo de nuevo.',
      )
    }
  }, [])

  const reset = useCallback(() => {
    requestId.current += 1
    setStatus(ANALYSIS_STATUS.IDLE)
    setResult(null)
    setError(null)
  }, [])

  return {
    status,
    result,
    error,
    history,
    analyze,
    reset,
    isAnalyzing: status === ANALYSIS_STATUS.ANALYZING,
  }
}
