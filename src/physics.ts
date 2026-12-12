const PLANCK_CONSTANT = 6.62607015e-34
const SPEED_OF_LIGHT = 299792458
const ELECTRON_VOLT_IN_JOULES = 1.602176634e-19
const NANOMETERS_PER_METER = 1e9

const PHOTON_ENERGY_FACTOR =
  (PLANCK_CONSTANT * SPEED_OF_LIGHT * NANOMETERS_PER_METER) / ELECTRON_VOLT_IN_JOULES

const NUMBER_PATTERN = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/
const INCOMPLETE_NUMBER_PATTERN = /^[+-]?(?:\.?|(?:\d+(?:\.\d*)?|\.\d+)[eE][+-]?)$/
const MAX_RELATIVE_FLOAT_STEP_FOR_SIX_DIGITS = 1e-6

export type WavelengthValidation =
  | { energy: number; error: null }
  | { energy: null; error: string }

export type MomentumValidation =
  | { wavelength: number; error: null }
  | { wavelength: null; error: string }

type NumberValidation =
  | { value: number; error: null }
  | { value: null; error: string }

type NumberMessages = {
  empty: string
  incomplete: string
  incompleteExponent: string
  malformed: string
  zero: string
  negative: string
}

const WAVELENGTH_MESSAGES: NumberMessages = {
  empty: 'Enter a vacuum wavelength in nm.',
  incomplete: 'Complete the number, for example 500.',
  incompleteExponent: 'Complete the exponent, for example 5e2.',
  malformed: 'Enter a number, for example 500 or 5e2.',
  zero: 'λ cannot be zero because E = hc/λ would involve division by zero.',
  negative: 'Wavelength represents a distance, which cannot be negative.',
}

const MOMENTUM_MESSAGES: NumberMessages = {
  empty: 'Enter a momentum magnitude in kg·m/s.',
  incomplete: 'Complete the number, for example 1e-24.',
  incompleteExponent: 'Complete the exponent, for example 1e-24.',
  malformed: 'Enter a number, for example 1e-24.',
  zero: 'At p = 0, the equation λ = h/p has no finite wavelength.',
  negative: 'Momentum magnitude represents a size, which cannot be negative.',
}

export function calculatePhotonEnergy(wavelengthNanometers: number): number {
  return PHOTON_ENERGY_FACTOR / wavelengthNanometers
}

export function calculateDeBroglieWavelength(momentum: number): number {
  return PLANCK_CONSTANT / momentum
}

export function isIncompleteNumberInput(input: string): boolean {
  return INCOMPLETE_NUMBER_PATTERN.test(input.trim())
}

function validatePositiveNumber(
  input: string,
  messages: NumberMessages,
): NumberValidation {
  const value = input.trim()

  if (!value) {
    return { value: null, error: messages.empty }
  }

  if (isIncompleteNumberInput(value)) {
    return { value: null, error: /[eE][+-]?$/.test(value) ? messages.incompleteExponent : messages.incomplete }
  }

  if (!NUMBER_PATTERN.test(value)) {
    return { value: null, error: messages.malformed }
  }

  const number = Number(value)
  const nonzeroSignificand = /[1-9]/.test(value.split(/[eE]/)[0])

  if (!Number.isFinite(number) || (number === 0 && nonzeroSignificand)) {
    return { value: null, error: 'This input is outside the calculator’s numerical range.' }
  }

  if (number === 0) {
    return { value: null, error: messages.zero }
  }

  if (number < 0) {
    return { value: null, error: messages.negative }
  }

  return { value: number, error: null }
}

export function validateWavelength(input: string): WavelengthValidation {
  const validation = validatePositiveNumber(input, WAVELENGTH_MESSAGES)
  if (validation.error !== null) return { energy: null, error: validation.error }

  const energy = calculatePhotonEnergy(validation.value)

  if (!Number.isFinite(energy) || energy <= 0) {
    return { energy: null, error: 'The calculator cannot represent this result reliably.' }
  }

  return { energy, error: null }
}

export function validateMomentum(input: string): MomentumValidation {
  const validation = validatePositiveNumber(input, MOMENTUM_MESSAGES)
  if (validation.error !== null) return { wavelength: null, error: validation.error }

  if (Number.MIN_VALUE / validation.value > MAX_RELATIVE_FLOAT_STEP_FOR_SIX_DIGITS) {
    return { wavelength: null, error: 'The calculator cannot represent this input reliably.' }
  }

  const wavelength = calculateDeBroglieWavelength(validation.value)

  if (
    !Number.isFinite(wavelength) || wavelength <= 0 ||
    Number.MIN_VALUE / wavelength > MAX_RELATIVE_FLOAT_STEP_FOR_SIX_DIGITS
  ) {
    return { wavelength: null, error: 'The calculator cannot represent this result reliably.' }
  }

  return { wavelength, error: null }
}

const SUPERSCRIPT_DIGITS: Record<string, string> = {
  '-': '⁻',
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
}

export function formatResult(value: number): string {
  const precision = value.toPrecision(6)

  if (value >= 0.001 && value < 1_000_000 && !precision.includes('e')) {
    return precision
  }

  const [mantissa, exponent] = value.toExponential(5).split('e')
  const superscript = String(Number(exponent))
    .split('')
    .map((character) => SUPERSCRIPT_DIGITS[character])
    .join('')

  return `${mantissa} × 10${superscript}`
}