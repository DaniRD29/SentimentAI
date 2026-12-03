import { useRef, useState } from 'react'
import { Eraser, Sparkles } from 'lucide-react'
import { APP } from '../../config/app'
import { EXAMPLE_PHRASES } from '../../data/examples'
import Button from '../ui/Button'
import Alert from '../ui/Alert'
import CautionTape from '../brand/CautionTape'
import CharacterCounter from './CharacterCounter'
import ExampleChips from './ExampleChips'
import ProcessingIndicator from './ProcessingIndicator'

export default function AnalysisForm({ onAnalyze, onClear, isAnalyzing }) {
  const [text, setText] = useState('')
  const [validation, setValidation] = useState(null)
  const textareaRef = useRef(null)

  function handleChange(event) {
    setText(event.target.value)
    if (validation) setValidation(null)
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (isAnalyzing) return

    const value = text.trim()

    if (!value) {
      setValidation('Escribe una frase antes de analizar.')
      return
    }

    if (value.length < APP.minChars) {
      setValidation(`La frase debe tener al menos ${APP.minChars} caracteres.`)
      return
    }

    setValidation(null)
    onAnalyze(value)
  }

  function handleClear() {
    setText('')
    setValidation(null)
    onClear()
    textareaRef.current?.focus()
  }

  function handleExample(phrase) {
    setText(phrase)
    setValidation(null)
    textareaRef.current?.focus()
  }

  return (
    <div className="relative">
      <CautionTape className="opacity-90" />

      <div className="space-y-5 px-5 pb-5 pt-8 sm:px-7 sm:pb-7 sm:pt-9">
        <div className="space-y-1.5">
          <h2 className="font-trench text-xl text-tape sm:text-2xl">Analiza tu frase</h2>
          <p className="text-sm text-cream/55">
            Escribe cómo te sientes o comparte un texto breve.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="space-y-2">
            <div className="flex items-end justify-between gap-3">
              <label
                htmlFor="sentiment-text"
                className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/50"
              >
                Tu frase
              </label>
              <CharacterCounter length={text.length} max={APP.maxChars} />
            </div>

            <textarea
              id="sentiment-text"
              ref={textareaRef}
              value={text}
              onChange={handleChange}
              maxLength={APP.maxChars}
              disabled={isAnalyzing}
              rows={5}
              placeholder="Ej. Hoy me siento lleno de energía y con ganas de comerme el mundo…"
              aria-invalid={Boolean(validation)}
              aria-describedby={validation ? 'sentiment-validation' : undefined}
              className="w-full resize-y rounded-xl border border-olive/60 bg-ink/50 px-4 py-3 text-sm leading-relaxed text-cream placeholder:text-cream/30 transition-colors focus:border-tape/70 focus:outline-none focus:ring-2 focus:ring-tape/20 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          {validation && (
            <div id="sentiment-validation">
              <Alert tone="error">{validation}</Alert>
            </div>
          )}

          <ExampleChips
            examples={EXAMPLE_PHRASES}
            onSelect={handleExample}
            disabled={isAnalyzing}
          />

          <div className="flex flex-col gap-3 border-t border-olive/30 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <ProcessingIndicator
              className={isAnalyzing ? 'opacity-100' : 'invisible'}
              label="Analizando sentimiento…"
            />

            <div className="flex flex-col gap-2 sm:flex-row">
              <Button type="button" variant="secondary" onClick={handleClear} disabled={isAnalyzing}>
                <Eraser className="size-4" aria-hidden="true" />
                Limpiar
              </Button>
              <Button type="submit" disabled={isAnalyzing}>
                <Sparkles className="size-4" aria-hidden="true" />
                {isAnalyzing ? 'Analizando…' : 'Analizar'}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
