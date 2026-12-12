type CalculatorPanelProps = {
  inputId: string
  title: string
  description: string
  inputLabel: string
  symbol: string
  unit: string
  placeholder: string
  buttonLabel: string
  note: string
  value: string
  error: string | null
  canCalculate: boolean
  onChange: (value: string) => void
  onBlur: () => void
  onCalculate: () => void
}

export default function CalculatorPanel({
  inputId,
  title,
  description,
  inputLabel,
  symbol,
  unit,
  placeholder,
  buttonLabel,
  note,
  value,
  error,
  canCalculate,
  onChange,
  onBlur,
  onCalculate,
}: CalculatorPanelProps) {
  return (
    <section className="panel input-panel" aria-labelledby="input-heading">
      <div className="panel-heading">
        <div>
          <p className="section-label">01 / INPUT</p>
          <h2 id="input-heading">{title}</h2>
        </div>
        <span className="panel-symbol" aria-hidden="true">{symbol}</span>
      </div>
      <p className="panel-description">{description}</p>

      <form onSubmit={(event) => { event.preventDefault(); onCalculate() }} noValidate>
        <label htmlFor={inputId}>{inputLabel} <span>({unit})</span></label>
        <div className={`input-wrap${error ? ' input-wrap-error' : ''}`}>
          <span className="input-symbol" aria-hidden="true">{symbol}</span>
          <input
            id={inputId}
            name={inputId}
            type="text"
            autoComplete="off"
            spellCheck={false}
            placeholder={placeholder}
            value={value}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${inputId}-error` : undefined}
            onChange={(event) => onChange(event.target.value)}
            onBlur={onBlur}
          />
          <span className="input-unit" aria-hidden="true">{unit}</span>
        </div>
        {error && <p className="field-error" id={`${inputId}-error`} role="alert">{error}</p>}
        <button className="calculate-button" type="submit" disabled={!canCalculate}>
          {buttonLabel} <span aria-hidden="true">→</span>
        </button>
      </form>

      <div className="input-note">
        <span className="note-symbol" aria-hidden="true">{symbol}</span>
        <p>{note}</p>
      </div>
    </section>
  )
}