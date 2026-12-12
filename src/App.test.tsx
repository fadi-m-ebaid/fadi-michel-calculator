import { flushSync } from 'react-dom'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from './App'

let container: HTMLDivElement
let root: Root

function inputElement() {
  return container.querySelector<HTMLInputElement>('.input-wrap input')!
}

function calculateButton() {
  return container.querySelector<HTMLButtonElement>('button[type="submit"]')!
}

function enterValue(value: string) {
  const input = inputElement()
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
  flushSync(() => {
    setValue.call(input, value)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

function blurInput() {
  flushSync(() => inputElement().dispatchEvent(new FocusEvent('focusout', { bubbles: true })))
}

function calculate() {
  flushSync(() => calculateButton().click())
}

function selectTab(type: 'photon' | 'momentum') {
  flushSync(() => container.querySelector<HTMLButtonElement>(`#${type}-tab`)!.click())
}

beforeEach(() => {
  container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)
  flushSync(() => root.render(<App />))
})

afterEach(() => {
  flushSync(() => root.unmount())
  container.remove()
})

describe('photon energy calculator', () => {
  it('shows the vacuum wavelength unit and keeps Calculate disabled initially', () => {
    expect(container.querySelector('label')?.textContent).toContain('Vacuum wavelength (nm)')
    expect(calculateButton().disabled).toBe(true)
    expect(container.textContent).toContain('E = hc / λ')
    expect(container.textContent).toContain('Wavelength (λ) is the distance between two successive peaks of a light wave in a vacuum.')
    expect(container.textContent).toContain('Shorter wavelengths mean higher frequencies, and higher frequencies mean more energy per photon. Halving the wavelength doubles the photon energy.')
  })

  it('validates as the input changes and clears the old result when editing', () => {
    enterValue('500')
    expect(calculateButton().disabled).toBe(false)
    calculate()
    expect(container.querySelector('output')?.textContent).toContain('2.47968')
    expect(container.querySelector('output')?.textContent).toContain('eV')

    enterValue('250')
    expect(calculateButton().disabled).toBe(false)
    expect(container.querySelector('output')?.textContent).not.toContain('2.47968')
    calculate()
    expect(container.querySelector('output')?.textContent).toContain('4.95937')
  })

  it('shows errors immediately and clears them as soon as the input is valid', () => {
    enterValue('-5')
    expect(container.querySelector('[role="alert"]')?.textContent).toBe('Wavelength represents a distance, which cannot be negative.')
    expect(inputElement().getAttribute('aria-invalid')).toBe('true')
    expect(calculateButton().disabled).toBe(true)

    enterValue('500')
    expect(container.querySelector('[role="alert"]')).toBeNull()
    expect(calculateButton().disabled).toBe(false)
  })

  it.each(['', '+', '-', '.', '-.', '1e', '1e+', '1e-'])(
    'defers the error for incomplete input %j until blur',
    (input) => {
      enterValue('500')
      calculate()
      enterValue(input)
      expect(calculateButton().disabled).toBe(true)
      expect(container.querySelector('[role="alert"]')).toBeNull()
      expect(container.querySelector('output')?.textContent).not.toContain('2.47968')
      blurInput()
      expect(container.querySelector('[role="alert"]')).not.toBeNull()
      expect(calculateButton().disabled).toBe(true)
    },
  )

  it('clears an incomplete-input error and enables Calculate as soon as the number is complete', () => {
    enterValue('1e-')
    blurInput()
    expect(container.querySelector('[role="alert"]')?.textContent).toBe('Complete the exponent, for example 5e2.')
    enterValue('1e-3')
    expect(container.querySelector('[role="alert"]')).toBeNull()
    expect(calculateButton().disabled).toBe(false)
  })

  it('shows an error immediately for malformed input', () => {
    enterValue('1e--')
    expect(container.querySelector('[role="alert"]')?.textContent).toBe('Enter a number, for example 500 or 5e2.')
    expect(calculateButton().disabled).toBe(true)
  })

  it('enables keyboard access to Calculate without waiting for blur', () => {
    enterValue('500')
    inputElement().focus()
    expect(calculateButton().disabled).toBe(false)
    calculateButton().focus()
    expect(document.activeElement).toBe(calculateButton())
  })

  it('rejects unreliable results and displays scientific notation for small energies', () => {
    enterValue('1e-306')
    expect(container.querySelector('[role="alert"]')?.textContent).toBe('The calculator cannot represent this result reliably.')
    expect(calculateButton().disabled).toBe(true)

    enterValue('1e12')
    calculate()
    expect(container.querySelector('output')?.textContent).toContain('1.23984 × 10⁻⁹')
  })
})

describe('de Broglie wavelength calculator', () => {
  beforeEach(() => selectTab('momentum'))

  it('shows the momentum unit, formula, and physical explanation', () => {
    expect(container.querySelector('label')?.textContent).toContain('Momentum magnitude (kg·m/s)')
    expect(calculateButton().disabled).toBe(true)
    expect(container.textContent).toContain('λ = h / p')
    expect(container.textContent).toContain('Momentum magnitude (p) describes how much momentum a particle has, regardless of its direction.')
    expect(container.textContent).toContain('Matter-wave wavelength')
    expect(container.textContent).toContain('Particles also exhibit wave-like behavior. Greater momentum corresponds to a shorter matter wavelength. Doubling the momentum halves the wavelength.')
  })

  it('calculates both reference cases and clears the old result when editing', () => {
    enterValue('1e-24')
    expect(calculateButton().disabled).toBe(false)
    calculate()
    expect(container.querySelector('output')?.textContent).toContain('6.62607 × 10⁻¹⁰')
    expect(container.querySelector('output')?.textContent).toContain('m')

    enterValue('2e-24')
    expect(container.querySelector('output')?.textContent).not.toContain('6.62607')
    calculate()
    expect(container.querySelector('output')?.textContent).toContain('3.31304 × 10⁻¹⁰')
  })

  it('shows scientific errors immediately and clears them for valid momentum', () => {
    enterValue('-1')
    expect(container.querySelector('[role="alert"]')?.textContent).toBe('Momentum magnitude represents a size, which cannot be negative.')
    expect(inputElement().getAttribute('aria-invalid')).toBe('true')
    expect(calculateButton().disabled).toBe(true)
    enterValue('1e-24')
    expect(container.querySelector('[role="alert"]')).toBeNull()
    expect(calculateButton().disabled).toBe(false)
  })

  it('defers incomplete notation errors until blur and recovers while typing', () => {
    enterValue('1e-')
    expect(container.querySelector('[role="alert"]')).toBeNull()
    expect(calculateButton().disabled).toBe(true)
    blurInput()
    expect(container.querySelector('[role="alert"]')?.textContent).toBe('Complete the exponent, for example 1e-24.')
    enterValue('1e-24')
    expect(container.querySelector('[role="alert"]')).toBeNull()
    expect(calculateButton().disabled).toBe(false)
  })

  it('rejects unreliable extreme values and accepts reliable extremes', () => {
    enterValue('1e290')
    expect(container.querySelector('[role="alert"]')?.textContent).toBe('The calculator cannot represent this result reliably.')
    expect(calculateButton().disabled).toBe(true)
    enterValue('1e-310')
    expect(container.querySelector('[role="alert"]')).toBeNull()
    expect(calculateButton().disabled).toBe(false)
  })
})

describe('educational validation messages', () => {
  it.each([
    ['photon', '', 'Enter a vacuum wavelength in nm.'],
    ['photon', '0', 'λ cannot be zero because E = hc/λ would involve division by zero.'],
    ['photon', '1e-400', 'This input is outside the calculator’s numerical range.'],
    ['momentum', '', 'Enter a momentum magnitude in kg·m/s.'],
    ['momentum', '0', 'At p = 0, the equation λ = h/p has no finite wavelength.'],
    ['momentum', '1e-400', 'This input is outside the calculator’s numerical range.'],
    ['momentum', 'abc', 'Enter a number, for example 1e-24.'],
  ] as const)('shows the appropriate message for %s input %j', (type, input, message) => {
    selectTab(type)
    enterValue('500')
    enterValue(input)
    if (!input) blurInput()
    expect(container.querySelector('[role="alert"]')?.textContent).toBe(message)
    expect(calculateButton().disabled).toBe(true)
  })
})

describe('calculator tabs', () => {
  it('keeps each calculator’s state separate when switching', () => {
    enterValue('500')
    calculate()
    selectTab('momentum')
    expect(inputElement().value).toBe('')
    enterValue('1e-24')
    calculate()
    selectTab('photon')
    expect(inputElement().value).toBe('500')
    expect(container.querySelector('output')?.textContent).toContain('2.47968')
    selectTab('momentum')
    expect(inputElement().value).toBe('1e-24')
    expect(container.querySelector('output')?.textContent).toContain('6.62607')
  })

  it('supports arrow, Home, and End keys with roving focus and linked panels', () => {
    const photonTab = container.querySelector<HTMLButtonElement>('#photon-tab')!
    const momentumTab = container.querySelector<HTMLButtonElement>('#momentum-tab')!
    photonTab.focus()
    flushSync(() => photonTab.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })))
    expect(document.activeElement).toBe(momentumTab)
    expect(momentumTab.getAttribute('aria-selected')).toBe('true')
    expect(momentumTab.tabIndex).toBe(0)
    expect(photonTab.tabIndex).toBe(-1)
    expect(container.querySelector('#momentum-panel')?.getAttribute('aria-labelledby')).toBe('momentum-tab')
    expect(container.querySelector('#photon-panel')?.hasAttribute('hidden')).toBe(true)
    flushSync(() => momentumTab.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true })))
    expect(document.activeElement).toBe(photonTab)
    flushSync(() => photonTab.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true })))
    expect(document.activeElement).toBe(momentumTab)
  })
})