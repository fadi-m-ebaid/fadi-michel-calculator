import { formatResult } from './physics'

type ResultPanelProps = {
  title: string
  symbol: string
  unit: string
  resultLabel: string
  emptyCaption: string
  resultCaption: string
  formula: string
  explanation: string
  value: number | null
}

export default function ResultPanel({
  title,
  symbol,
  unit,
  resultLabel,
  emptyCaption,
  resultCaption,
  formula,
  explanation,
  value,
}: ResultPanelProps) {
  const formatted = value === null ? null : formatResult(value)

  return (
    <section className="panel result-panel" aria-labelledby="result-heading">
      <div className="panel-heading">
        <div>
          <p className="section-label">02 / RESULT</p>
          <h2 id="result-heading">{title}</h2>
        </div>
        <span className="result-symbol" aria-hidden="true">{symbol}</span>
      </div>

      <div className="result-display" aria-live="polite" aria-atomic="true">
        <p className="result-label">{resultLabel}</p>
        <output className={`result-value${formatted === null ? ' result-empty' : ''}`}>
          <span>{formatted === null ? '—' : `≈ ${formatted}`}</span>
          <span className="result-unit">{unit}</span>
        </output>
        <p className="result-caption">{formatted === null ? emptyCaption : resultCaption}</p>
      </div>

      <div className="relationship">
        <div className="relationship-heading">
          <p className="section-label">THE RELATIONSHIP</p>
          <p className="formula">{formula}</p>
        </div>
        <p>{explanation}</p>
      </div>
    </section>
  )
}