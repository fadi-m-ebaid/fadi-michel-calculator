# Manual Testing Checklist

## Calculations and Explanations

| Test ID | User story | Test scenario | Expected result | Actual result | Status |
| --- | --- | --- | --- | --- | --- |
| MT-01 | US1 | Enter `500` nm and calculate photon energy. | Calculate enables while typing; the result is approximately `2.47968 eV`. | Pass confirmed by user | Passed |
| MT-02 | US1 | Enter `250` nm and calculate photon energy. | The result is approximately `4.95937 eV`, approximately twice the 500 nm result. | Pass confirmed by user | Passed |
| MT-03 | US2 | Enter `1e-24` kg·m/s and calculate the de Broglie wavelength. | Calculate enables while typing; the result is approximately `6.62607 × 10⁻¹⁰ m`. | Pass confirmed by user | Passed |
| MT-04 | US2 | Enter `2e-24` kg·m/s and calculate the de Broglie wavelength. | The result is approximately `3.31304 × 10⁻¹⁰ m`, approximately half the `1e-24` result. | Pass confirmed by user | Passed |
| MT-05 | US1 | Read the photon input description, formula, and explanation. | The input is labeled vacuum wavelength in nm; the text explains wavelength in a vacuum, `E = hc/λ`, and why halving wavelength doubles photon energy. | Pass confirmed by user | Passed |
| MT-06 | US2 | Read the momentum input description, result label, formula, and explanation. | Momentum magnitude is labeled in kg·m/s and described independently of direction; the result is labeled Matter-wave wavelength, with `λ = h/p` and an explanation that doubling momentum halves wavelength. | Pass confirmed by user | Passed |

## Validation and Recalculation

| Test ID | User story | Test scenario | Expected result | Actual result | Status |
| --- | --- | --- | --- | --- | --- |
| MT-07 | US1, US2 | On each calculator, leave the input empty and move focus away. | Calculate is disabled; an inline message asks for the input and includes its expected unit. | Pass confirmed by user | Passed |
| MT-08 | US1, US2 | Enter `0` in each calculator. | Calculate stays disabled. Photon feedback explains division by zero; momentum feedback explains that zero momentum has no finite wavelength. | Pass confirmed by user | Passed |
| MT-09 | US1, US2 | Enter `-1` in each calculator. | Calculate stays disabled. Inline feedback explains that wavelength is a distance or momentum magnitude is a size and cannot be negative. | Pass confirmed by user | Passed |
| MT-10 | US1, US2 | Enter `abc` in each calculator. | Calculate stays disabled and an inline message gives a relevant numerical example. | Pass confirmed by user | Passed |
| MT-11 | US1, US2 | In each calculator, type `1e-`, move focus away, then complete it as `1e-3` for photon energy or `1e-24` for momentum. | While typing the incomplete exponent, Calculate is disabled with no error. On blur, guidance gives a relevant example. Completing the input clears the error and immediately enables Calculate. | Pass confirmed by user | Passed |
| MT-12 | US1, US2 | Enter `1e309` and `1e-400` in each calculator. | Calculate stays disabled and the message identifies an input numerical-range limitation, not a physical zero or negative value. | Pass confirmed by user | Passed |
| MT-13 | US1, US2 | Enter `1e-306` nm for photon energy and `1e290` kg·m/s for momentum. | Calculate stays disabled and feedback says the result cannot be represented reliably. | Pass confirmed by user | Passed |
| MT-14 | US1, US2 | Calculate with `1e-305` and `1e308` nm, then with `1e-310` and `1e270` kg·m/s. | All four inputs are accepted; each produces a positive, finite result in scientific notation. | Pass confirmed by user | Passed |
| MT-15 | US1 | Calculate photon energy for `2e6`, `1e6`, `0.002`, and `0.001` nm. | Results use six significant figures. Values below `0.001` or at least `1,000,000` use scientific notation; the others use ordinary notation. | Pass confirmed by user | Passed |
| MT-16 | US3 | On each calculator, calculate a valid result, then change the input before calculating again. | The old result clears immediately. A valid new input enables Calculate immediately; recalculating shows the new result and explanation. | Pass confirmed by user | Passed |

## Navigation and Appearance

| Test ID | User story | Test scenario | Expected result | Actual result | Status |
| --- | --- | --- | --- | --- | --- |
| MT-17 | US1, US2, US3 | Calculate a result in each tab, then switch between the tabs. | Each tab shows its own input, result, formula, and explanation without mixing the calculators. | Pass confirmed by user | Passed |
| MT-18 | US1, US2 | Navigate the tabs and controls using the keyboard, including arrow keys, Home, End, Tab, and Enter or Space. | The selected tab and focus are visible; keyboard navigation reaches the inputs and Calculate, and the controls operate without a mouse. | Pass confirmed by user | Passed |
| MT-19 | US1, US2 | View both calculators at a desktop width. | Input and result appear side by side; units, explanations, errors, and focus indicators are readable without overlap. | Pass confirmed by user | Passed |
| MT-20 | US1, US2 | View both calculators at a mobile width and show an inline error. | Input and result stack vertically; tabs, units, explanations, errors, and focus indicators remain readable without clipping or page-level horizontal scrolling. | Pass confirmed by user | Passed |

## Observations

### OBS-01

Classification: Product quality improvement

The subtitle "A little more clarity on the nature of light." was too narrow because the product covers both photon energy and matter-wave wavelength.

Improvement: Replace it with "Discover the physics behind every calculation."

Implementation: Implemented. Existing app interaction tests passed after the change.

Verification: Personal subtitle retest passed, confirmed by user.

### OBS-02

Classification: Product quality improvement

During my initial product review, I noticed that some validation messages did not clearly explain the scientific reason behind invalid inputs. The educational explanations also needed to help students better understand the physical relationships.

Improvement: We refined the explanations with simple examples of inverse relationships and improved validation messages to distinguish scientifically invalid inputs from numerical limitations.

Implementation: Implemented.

Verification: Passed in the user-confirmed manual tests.

## Retest Results

| Observation | Retest result | Status |
| --- | --- | --- |
| OBS-01 | Updated subtitle verified by user. | Passed |