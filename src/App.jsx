import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Card from './components/ui/Card'
import AnalysisForm from './components/analysis/AnalysisForm'
import ResultPanel from './components/result/ResultPanel'
import HistoryPanel from './components/history/HistoryPanel'
import { ANALYSIS_STATUS, useSentimentAnalysis } from './hooks/useSentimentAnalysis'
import { APP } from './config/app'

const HIGHLIGHTS = ['3 emociones', 'Red neuronal', 'Diseño responsivo']

export default function App() {
  const { status, result, error, history, analyze, reset } = useSentimentAnalysis()

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6">
        <section className="py-10 sm:py-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-tape/30 bg-tape/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-tape">
            <span className="size-1.5 rounded-full bg-tape animate-pulse-soft" aria-hidden="true" />
            {APP.badge}
          </span>

          <h1 className="mt-5 max-w-3xl font-trench text-3xl leading-[1.08] text-cream sm:text-4xl lg:text-5xl">
            Descubre la <span className="text-tape text-shadow-trench">emoción</span> detrás de tus
            palabras
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream/55 sm:text-base">
            {APP.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/45">
            {HIGHLIGHTS.map((item) => (
              <span key={item} className="rounded-full border border-olive/50 px-3 py-1">
                {item}
              </span>
            ))}
          </div>
        </section>

        <section
          id="analisis"
          aria-label="Análisis de sentimiento"
          className="grid gap-5 pb-10 lg:grid-cols-5"
        >
          <div className="lg:col-span-3">
            <Card>
              <AnalysisForm
                onAnalyze={analyze}
                onClear={reset}
                isAnalyzing={status === ANALYSIS_STATUS.ANALYZING}
              />
            </Card>
          </div>
          <div className="lg:col-span-2">
            <ResultPanel status={status} result={result} error={error} />
          </div>
        </section>

        <section className="pb-14" aria-label="Historial de análisis">
          <HistoryPanel history={history} />
        </section>
      </main>

      <Footer />
    </div>
  )
}
