import { useState, type KeyboardEvent } from 'react'
import CalculatorPanel from './CalculatorPanel'
import ResultPanel from './ResultPanel'
import { isIncompleteNumberInput, validateMomentum, validateWavelength } from './physics'

type CalculatorType = 'photon' | 'momentum'
type Validation = { value: number | null; error: string | null }
type CalculatorState = { input: string; validation: Validation | null; result: number | null }

const calculators = {
  photon: {
    tab: 'Photon Energy',
    symbol: 'E',
    inputId: 'wavelength',
    inputTitle: 'Wavelength',
    description: 'Wavelength (λ) is the distance between two successive peaks of a light wave in a vacuum.',
    inputLabel: 'Vacuum wavelength',
    inputSymbol: 'λ',
    inputUnit: 'nm',
    placeholder: 'e.g. 500',
    buttonLabel: 'Calculate energy',
    note: 'Wavelength is measured in nanometers, where 1 nm = 10⁻⁹ m.',
    resultTitle: 'Photon energy',
    resultUnit: 'eV',
    resultLabel: 'ENERGY OF ONE PHOTON',
    emptyCaption: 'Energy carried by a single photon.',
    resultCaption: 'Energy carried by one photon at this vacuum wavelength.',
    formula: 'E = hc / λ',
    explanation: 'Shorter wavelengths mean higher frequencies, and higher frequencies mean more energy per photon. Halving the wavelength doubles the photon energy.',
  },
  momentum: {
    tab: 'de Broglie Wavelength',
    symbol: 'λ',
    inputId: 'momentum',
    inputTitle: 'Momentum',
    description: 'Momentum magnitude (p) describes how much momentum a particle has, regardless of its direction.',
    inputLabel: 'Momentum magnitude',
    inputSymbol: 'p',
    inputUnit: 'kg·m/s',
    placeholder: 'e.g. 1e-24',
    buttonLabel: 'Calculate wavelength',
    note: 'Planck’s constant h = 6.62607015 × 10⁻³⁴ J·s.',
    resultTitle: 'de Broglie wavelength',
    resultUnit: 'm',
    resultLabel: 'Matter-wave wavelength',
    emptyCaption: 'Wavelength associated with the particle.',
    resultCaption: 'Wavelength associated with a particle at this momentum.',
    formula: 'λ = h / p',
    explanation: 'Particles also exhibit wave-like behavior. Greater momentum corresponds to a shorter matter wavelength. Doubling the momentum halves the wavelength.',
  },
}

function validateInput(type: CalculatorType, input: string): Validation {
  if (type === 'photon') {
    const validation = validateWavelength(input)
    return { value: validation.energy, error: validation.error }
  }

  const validation = validateMomentum(input)
  return { value: validation.wavelength, error: validation.error }
}

export default function App() {
  const [active, setActive] = useState<CalculatorType>('photon')
  const [states, setStates] = useState<Record<CalculatorType, CalculatorState>>({
    photon: { input: '', validation: null, result: null },
    momentum: { input: '', validation: null, result: null },
  })

  function handleInputChange(value: string) {
    setStates((previous) => ({
      ...previous,
      [active]: {
        input: value,
        validation: isIncompleteNumberInput(value) ? null : validateInput(active, value),
        result: null,
      },
    }))
  }

  function handleBlur() {
    setStates((previous) => ({
      ...previous,
      [active]: { ...previous[active], validation: validateInput(active, previous[active].input) },
    }))
  }

  function handleCalculate() {
    setStates((previous) => ({
      ...previous,
      [active]: { ...previous[active], result: previous[active].validation?.value ?? null },
    }))
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    let next: CalculatorType
    if (event.key === 'Home') next = 'photon'
    else if (event.key === 'End') next = 'momentum'
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      next = active === 'photon' ? 'momentum' : 'photon'
    } else return

    event.preventDefault()
    setActive(next)
    event.currentTarget.parentElement?.querySelector<HTMLButtonElement>(`#${next}-tab`)?.focus()
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <div className="brand-mark" aria-hidden="true">ψ</div>
          <div className="brand-name">Quantum<span>Lab</span></div>
          <span className="header-label">PHYSICS LEARNING TOOL</span>
        </div>
      </header>

      <main className="page-shell">
        <div className="page-heading">
          <p className="eyebrow"><span aria-hidden="true" /> QUANTUM PHYSICS</p>
          <h1>Quantum Learning Calculator</h1>
          <p className="page-subtitle">Discover the physics behind every calculation.</p>
        </div>

        <div className="tabs" role="tablist" aria-label="Calculation type">
          {(Object.keys(calculators) as CalculatorType[]).map((type) => (
            <button
              key={type}
              className="tab"
              id={`${type}-tab`}
              type="button"
              role="tab"
              aria-selected={active === type}
              aria-controls={`${type}-panel`}
              tabIndex={active === type ? 0 : -1}
              onClick={() => setActive(type)}
              onKeyDown={handleTabKeyDown}
            >
              <span className="tab-symbol" aria-hidden="true">{calculators[type].symbol}</span>
              {calculators[type].tab}
            </button>
          ))}
        </div>

        {(Object.keys(calculators) as CalculatorType[]).map((type) => {
          const calculator = calculators[type]
          const state = states[type]
          return (
            <div
              key={type}
              id={`${type}-panel`}
              role="tabpanel"
              aria-labelledby={`${type}-tab`}
              className="calculator-grid"
              hidden={active !== type}
              tabIndex={active === type ? 0 : -1}
            >
              {active === type && (
                <>
                  <CalculatorPanel
                    inputId={calculator.inputId}
                    title={calculator.inputTitle}
                    description={calculator.description}
                    inputLabel={calculator.inputLabel}
                    symbol={calculator.inputSymbol}
                    unit={calculator.inputUnit}
                    placeholder={calculator.placeholder}
                    buttonLabel={calculator.buttonLabel}
                    note={calculator.note}
                    value={state.input}
                    error={state.validation?.error ?? null}
                    canCalculate={state.validation?.value != null}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    onCalculate={handleCalculate}
                  />
                  <ResultPanel
                    title={calculator.resultTitle}
                    symbol={calculator.symbol}
                    unit={calculator.resultUnit}
                    resultLabel={calculator.resultLabel}
                    emptyCaption={calculator.emptyCaption}
                    resultCaption={calculator.resultCaption}
                    formula={calculator.formula}
                    explanation={calculator.explanation}
                    value={state.result}
                  />
                </>
              )}
            </div>
          )
        })}

        <footer className="page-footer">
          <span>QUANTUM LAB <span aria-hidden="true">/</span> {calculators[active].tab.toUpperCase()}</span>
          <span>Built on the fundamentals of physics</span>
        </footer>
      </main>
    </>
  )
}