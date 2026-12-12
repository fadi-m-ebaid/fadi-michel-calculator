import { describe, expect, it } from 'vitest'
import {
  calculateDeBroglieWavelength,
  calculatePhotonEnergy,
  formatResult,
  isIncompleteNumberInput,
  validateMomentum,
  validateWavelength,
} from './physics'

describe('photon energy', () => {
  it.each([
    [500, 2.47968],
    [250, 4.95937],
  ])('calculates the reference energy for %s nm', (wavelength, expected) => {
    expect(calculatePhotonEnergy(wavelength)).toBeCloseTo(expected, 5)
  })

  it('uses the inverse relationship without rounding the calculation', () => {
    const energy = calculatePhotonEnergy(500)
    expect(calculatePhotonEnergy(250)).toBe(energy * 2)
    expect(energy).not.toBe(2.47968)
  })
})

describe('de Broglie wavelength', () => {
  it.each([
    [1e-24, '6.62607 × 10⁻¹⁰'],
    [2e-24, '3.31304 × 10⁻¹⁰'],
  ])('calculates the reference wavelength for %s kg·m/s', (momentum, expected) => {
    expect(formatResult(calculateDeBroglieWavelength(momentum))).toBe(expected)
  })

  it('halves the wavelength when momentum doubles', () => {
    expect(calculateDeBroglieWavelength(2e-24)).toBe(calculateDeBroglieWavelength(1e-24) / 2)
  })
})

describe('wavelength validation', () => {
  it.each(['', ' ', 'abc', '1nm', '1e', '0x10', '0', '-1', 'Infinity', '1e309', '1e-400']) (
    'rejects invalid input %j',
    (input) => {
      expect(validateWavelength(input).error).toBeTruthy()
    },
  )

  it.each(['500', '.5', '5e2', '1e-305', '1e308'])('accepts reliable input %s', (input) => {
    const result = validateWavelength(input)
    expect(result.error).toBeNull()
    expect(result.energy).toBeGreaterThan(0)
    expect(Number.isFinite(result.energy)).toBe(true)
  })

  it('rejects a finite wavelength whose energy overflows', () => {
    expect(validateWavelength('1e-306').error).toBe('The calculator cannot represent this result reliably.')
  })

  it.each([
    ['', 'Enter a vacuum wavelength in nm.'],
    ['.', 'Complete the number, for example 500.'],
    ['1e-', 'Complete the exponent, for example 5e2.'],
    ['abc', 'Enter a number, for example 500 or 5e2.'],
    ['0', 'λ cannot be zero because E = hc/λ would involve division by zero.'],
    ['-0', 'λ cannot be zero because E = hc/λ would involve division by zero.'],
    ['0e-400', 'λ cannot be zero because E = hc/λ would involve division by zero.'],
    ['-1', 'Wavelength represents a distance, which cannot be negative.'],
    ['1e309', 'This input is outside the calculator’s numerical range.'],
    ['1e-400', 'This input is outside the calculator’s numerical range.'],
    ['-1e-400', 'This input is outside the calculator’s numerical range.'],
  ])('explains wavelength input %j accurately', (input, message) => {
    expect(validateWavelength(input).error).toBe(message)
  })
})

describe('momentum validation', () => {
  it.each(['', ' ', 'abc', '1kg', '1e-', '0x10', '0', '-1', 'Infinity', '1e309', '1e-400'])(
    'rejects invalid input %j',
    (input) => {
      expect(validateMomentum(input).error).toBeTruthy()
    },
  )

  it.each(['1e-24', '2e-24', '.5', '1e-310', '1e270'])(
    'accepts reliable input %s',
    (input) => {
      const result = validateMomentum(input)
      expect(result.error).toBeNull()
      expect(result.wavelength).toBeGreaterThan(0)
      expect(Number.isFinite(result.wavelength)).toBe(true)
    },
  )

  it.each([
    ['', 'Enter a momentum magnitude in kg·m/s.'],
    ['.', 'Complete the number, for example 1e-24.'],
    ['1e-', 'Complete the exponent, for example 1e-24.'],
    ['abc', 'Enter a number, for example 1e-24.'],
    ['0', 'At p = 0, the equation λ = h/p has no finite wavelength.'],
    ['-0', 'At p = 0, the equation λ = h/p has no finite wavelength.'],
    ['0e-400', 'At p = 0, the equation λ = h/p has no finite wavelength.'],
    ['-1', 'Momentum magnitude represents a size, which cannot be negative.'],
    ['1e309', 'This input is outside the calculator’s numerical range.'],
    ['1e-400', 'This input is outside the calculator’s numerical range.'],
    ['-1e-400', 'This input is outside the calculator’s numerical range.'],
    ['1e-320', 'The calculator cannot represent this input reliably.'],
    ['1e285', 'The calculator cannot represent this result reliably.'],
    ['1e290', 'The calculator cannot represent this result reliably.'],
  ])('explains momentum input %j accurately', (input, message) => {
    expect(validateMomentum(input).error).toBe(message)
  })
})

describe('incomplete number input', () => {
  it.each(['', ' ', '+', '-', '.', '-.', '1e', '1E+', '1e-', '.5e-', '1.e+'])(
    'recognizes %j as incomplete',
    (input) => {
      expect(isIncompleteNumberInput(input)).toBe(true)
    },
  )

  it.each(['1', '.5', '1e-3', '-5', 'abc', '1e--', '1nm'])(
    'does not treat %j as incomplete',
    (input) => {
      expect(isIncompleteNumberInput(input)).toBe(false)
    },
  )
})

describe('result formatting', () => {
  it.each([
    [2.479683968, '2.47968'],
    [1, '1.00000'],
    [0.001, '0.00100000'],
    [0.000999, '9.99000 × 10⁻⁴'],
    [999999, '999999'],
    [1000000, '1.00000 × 10⁶'],
    [1e-305, '1.00000 × 10⁻³⁰⁵'],
  ])('formats %s as %s', (value, expected) => {
    expect(formatResult(value)).toBe(expected)
  })
})