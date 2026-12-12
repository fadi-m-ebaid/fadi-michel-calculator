# User Stories

## Job 1: Understand or check a result

### US1: Photon Energy
As a physics student, I want to calculate and interpret photon energy from wavelength, so that I can understand or check my reasoning.

Acceptance criteria:
- Given a valid wavelength λ in nm, when I calculate, then I see photon energy E in eV, the formula E = hc/λ, and a short explanation of the physical meaning and inverse relationship.
- Describe wavelength as the distance between successive peaks of a light wave in a vacuum. Explain that shorter wavelengths mean higher frequencies and more energy per photon, and halving wavelength doubles photon energy.

### US2: de Broglie Wavelength
As a physics student, I want to calculate and interpret de Broglie wavelength from momentum magnitude, so that I can understand or check my reasoning.

Acceptance criteria:
- Given a valid momentum magnitude p in kg·m/s, when I calculate, then I see wavelength λ in m, the formula λ = h/p, and a short explanation of the physical meaning and inverse relationship.
- Describe momentum magnitude as how much momentum a particle has regardless of direction, and label the result “Matter-wave wavelength”. Explain wave-like behavior and that doubling momentum halves the wavelength.

## Job 2: Explore a relationship

### US3: Recalculate and Explore
As a physics student, I want to see how changing an input affects photon energy or de Broglie wavelength, so that I can build intuition about their relationship.

Acceptance criteria:
- Given a result, when I change the input and calculate again, then I see the new result and explanation.

---
### US4: Quantized Energy Levels

As a physics student, I want to calculate and explore the allowed energy levels of a particle confined in a one-dimensional infinite potential well, so that I can understand how confinement affects energy quantization.

Acceptance criteria:
- Given a valid particle mass m, well width L, and positive integer quantum number n, when I calculate, then I see the energy level Eₙ, its unit, the formula Eₙ = n²π²ℏ²/(2mL²), and a short physical explanation.
- Given fixed particle mass and quantum number, when I halve the well width, then the energy quadruples.
- Given fixed particle mass and well width, when I double the quantum number, then the energy quadruples.
- Given invalid inputs, then Calculate is disabled and meaningful validation feedback is displayed.
- Explain that confinement leads to discrete allowed energy levels and that stronger confinement increases the energy at a fixed quantum number.

Future enhancement: This story is outside the current product scope.

## Shared Acceptance Criteria

- Show the expected input units directly beside each input label before the student enters anything.
- Validate input as the student types. Enable Calculate immediately for valid input, and keep it disabled for empty, incomplete, or invalid input.
- Show a small inline validation message for invalid inputs. Explain that zero wavelength causes division by zero, zero momentum has no finite wavelength, and negative distances or momentum magnitudes are invalid.
- Give unit-specific guidance for empty inputs and relevant examples for malformed numbers. Do not show an error while the student is entering an incomplete number, such as 1e-. If it remains incomplete on blur, show guidance; for an incomplete exponent, show a calculator-specific example.
- Clear previous errors as soon as the input becomes valid, and clear outdated results whenever the input changes.
- Accept positive, finite numerical inputs only when the calculation produces a reliable positive, finite result. Identify input range limits and unrepresentable or unreliable results as numerical limitations, not scientific errors.
- Reject empty, malformed, zero, and negative inputs.
- Handle very small and very large inputs safely without arbitrary limits.
- Display results using six significant figures. Use scientific notation for results below 0.001 or greater than or equal to 1,000,000. These are formatting thresholds, not input limits.
- Use standard scientific symbols such as λ, ×, ≈, and ⁻.
- Use full numerical precision internally without premature rounding.

## Scientific Reference Cases

1. Photon energy: λ = 500 nm → E ≈ 2.47968 eV
2. Photon energy: λ = 250 nm → E ≈ 4.95937 eV
3. de Broglie: p = 1 × 10⁻²⁴ kg·m/s → λ ≈ 6.62607 × 10⁻¹⁰ m
4. de Broglie: p = 2 × 10⁻²⁴ kg·m/s → λ ≈ 3.31304 × 10⁻¹⁰ m

Use these reference cases to verify calculation accuracy and inverse relationships.

## Status

US1: Implemented
US2: Implemented
US3: Implemented
US4: Not implemented