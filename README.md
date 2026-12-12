# QuantumLab

## Quantum Learning Calculator

**Discover the physics behind every calculation.**

**Live application:** [Try QuantumLab](https://fadi-m-ebaid.github.io/fadi-michel-calculator/)

QuantumLab helps physics students calculate photon energy and de Broglie wavelength, check their reasoning, and explore how changing an input affects the result. The calculator was chosen to make introductory quantum relationships tangible while providing a foundation for future learning tools.

## Application Preview

![QuantumLab Photon Energy Calculator](docs/images/quantumlab-preview.png)

*Photon energy calculation with scientific results and educational explanations.*

## Product Philosophy

QuantumLab is more than a scientific calculator. It is an educational tool designed to help physics students calculate, understand, and explore quantum physics.

The product is guided by four principles:

- **Scientific accuracy:** Provide reliable calculations, correct scientific formulas, units, and physically accurate explanations.
- **Educational value:** Help students understand the physical meaning behind results, explore relationships between quantities, and learn from scientifically meaningful validation feedback.
- **Simplicity:** Make complex scientific concepts approachable without unnecessary features, information, or technical complexity.
- **Extensibility:** Maintain a modular foundation that supports future calculations, interactive visualizations, simulations, and educational content without overengineering the current product.

The guiding principle is that students should not only obtain a numerical result but also understand the physics behind it.

## Current Features

- Photon energy from vacuum wavelength and de Broglie wavelength from momentum magnitude.
- Formulas, units, and explanations of the physical relationships.
- Live input validation with scientific and numerical feedback.
- Six-significant-figure results and scientific notation where appropriate.
- Responsive layout and keyboard-accessible calculator tabs and controls.

## Technology Stack and Architecture

- **React and TypeScript:** Reusable UI components and typed application logic.
- **Vite:** Local development server and production bundling.
- **Plain CSS:** Responsive styling without a UI library.
- **Vitest and jsdom:** Automated calculation and DOM interaction tests.

The UI components manage input and result presentation; `src/physics.ts` contains the scientific calculations, input validation, and result formatting. Everything runs in the browser because the current calculations require neither a backend nor stored user data.

## Getting Started

### Prerequisites

- Node.js 24 LTS (recommended).
- npm (included with Node.js).
- A modern web browser.
- An internet connection to install dependencies.

**Verified environment:** Node.js v26.15.0 and npm 11.21.3. Clean dependency installation, all 118 automated tests, production build, and manual smoke testing passed in this environment. Node.js 24 LTS has not been directly tested.

### Installation and Startup

From the project root:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173/`. If PowerShell blocks `npm.ps1`, use `npm.cmd` in place of `npm`.

### Running Tests

Run the automated tests:

```sh
npm test
```

### Production Build

Create the production build in `dist/`:

```sh
npm run build
```

## Scientific Foundation

- **Photon energy:** $E = hc/\lambda$, where $\lambda$ is vacuum wavelength. The input is in nm; it is converted to meters for the calculation, and the energy is displayed in eV.
- **de Broglie wavelength:** $\lambda = h/p$, where $p$ is the particle's momentum magnitude in kg·m/s and the wavelength is displayed in m.

The calculations use these exact SI-defined values:

| Quantity | Value |
| --- | --- |
| Planck constant $h$ | $6.62607015 \times 10^{-34}$ J·s |
| Speed of light in vacuum $c$ | $299792458$ m/s |
| Electron volt | $1\ \mathrm{eV} = 1.602176634 \times 10^{-19}$ J |
| Nanometer | $1\ \mathrm{nm} = 10^{-9}$ m |

Results are displayed to six significant figures. Values below `0.001` or at least `1,000,000` use scientific notation; rounding can also trigger it near the upper boundary. Calculations use JavaScript floating-point numbers without rounding intermediate results for display.

**References**

- NIST: [Planck constant](https://physics.nist.gov/cgi-bin/cuu/Value?h), [speed of light in vacuum](https://physics.nist.gov/cgi-bin/cuu/Value?c), and [electron volt in joules](https://physics.nist.gov/cgi-bin/cuu/Value?evj).
- OpenStax, *University Physics Volume 3*: [Photoelectric Effect](https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect) and [De Broglie's Matter Waves](https://openstax.org/books/university-physics-volume-3/pages/6-5-de-broglies-matter-waves).

## Product Specifications

- [App Roles](docs/app-roles.md)
- [Jobs To Be Done](docs/jobs-to-be-done.md)
- [User Stories](docs/user-stories.md)

US1 (Photon Energy), US2 (de Broglie Wavelength), and US3 (Recalculate and Explore) are implemented. US4 (Quantized Energy Levels) is not implemented and is a future enhancement outside the current scope.

## Testing and Quality Assurance

Browser compatibility was manually verified in Google Chrome and Microsoft Edge.

The final regression run passed **118 automated tests** and the production build. The project author performed and confirmed that all **20 manual tests** passed; see the [manual testing checklist](docs/manual-testing.md).

Automated tests cover the scientific reference cases and inverse relationships, input validation and numerical limits, formatting, educational content, and UI interactions including recalculation and tab navigation. Manual testing covered the reference cases, validation, explanations, keyboard use, and desktop/mobile appearance.

An independent verification was also performed in an isolated copy of the project, excluding existing dependencies and build output.

| Verification | Result |
| --- | --- |
| Clean dependency installation | Passed |
| Scientific calculation and validation tests | 89/89 passed |
| Application tests | 29/29 passed |
| Total automated tests | 118/118 passed |
| Production build | Passed |
| Application startup | Passed |
| Manual smoke testing | Passed |

## AI-Assisted Development

GitHub Copilot in VS Code, using GPT-6.1 Terra, was used for application implementation, automated testing, and technical refinements.

Microsoft Copilot assisted with product planning, requirements refinement, technical decisions, product review, and verification guidance.

The project author directed development, approved product decisions, identified improvements, and personally performed manual acceptance testing and independent technical verification.

The original GitHub Copilot session export is included in the transcripts folder. An edited and condensed docs/product-collaboration-record.md is provided for the Microsoft Copilot discussions because a native export option was not available in the interface used.

The author manually added the future US4 story to the product documentation and updated the README with the verified development environment and clean-install verification results. These were documentation changes, not application-code changes.

The project author did not manually write or edit any application code.

## Assumptions and Limitations

- Photon wavelength is measured in a vacuum. The matter-wave calculator uses the supplied momentum magnitude; it does not calculate momentum from mass or velocity. For relativistic cases, the supplied momentum must be appropriate to the situation.
- Inputs must be positive, finite, and numerically representable. Floating-point overflow, underflow, and insufficient precision can limit accepted values or results; the application reports these as numerical limitations.
- The interface uses fixed input and output units and does not calculate measurement uncertainty or propagate input significant figures.
- Calculations run locally in the browser; there is no backend or persistent storage. Results are not retained after a page reload.
- The current product contains only the two calculators. US4, graphs, and simulations are not implemented.

## Future Growth Opportunities

Potential enhancements, not delivery commitments, include:

- US4: Quantized energy levels in a one-dimensional infinite potential well.
- Additional quantum physics calculations.
- Interactive scientific visualizations and simulations.
- More educational content and learning experiences.