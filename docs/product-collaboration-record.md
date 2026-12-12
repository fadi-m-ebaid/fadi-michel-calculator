# QuantumLab: Product Collaboration Record

**Participants:** Fadi Michel and Microsoft Copilot  
**Format:** organized by topic.

## 1. Requirements Analysis

**Fadi:** I want to work through the requirements together, one step at a time. I need honest, professional and logical feedback, not automatic agreement.

**Microsoft Copilot:** The core deliverables are a working browser calculator, the AI session transcripts and three linked product documents. A focused product that works reliably is more valuable than a large, unfinished one. We should define the user, the jobs and the acceptance criteria before implementation.

**Fadi:** I want to use the term product, not MVP. The assignment asks for a product.

**Microsoft Copilot:** Agreed. We can define a complete current scope and separately identify future opportunities, without describing the delivered product as unfinished.

## 2. Product Vision

**Fadi:** I want to build a quantum physics learning calculator. The audience should be physics students, without limiting it to a particular degree level. I want the product to offer more than a numerical answer.

**Microsoft Copilot:** Photon energy and de Broglie wavelength are suitable calculations for that purpose. Both demonstrate inverse relationships and can help students connect equations to physical behavior.

**Fadi:** I want the product philosophy included in the README.

**Microsoft Copilot:** The four principles we developed are scientific accuracy, educational value, simplicity and extensibility. The product should help students understand the physics behind the result without introducing unnecessary complexity.

## 3. Product Scope and Requirements

**Fadi:** Let's define the App Roles, Jobs To Be Done and user stories before implementation. I want the specifications reviewed first.

**Microsoft Copilot:** The requirements should connect a real student need to an observable behavior. The two calculators serve the need to calculate physical quantities, while recalculation serves the need to explore relationships.

**Fadi:** We have agreed on the units. Let's keep the scope focused rather than reopening those decisions.

**Microsoft Copilot:** The agreed scientific contract is:

| Calculator | Input | Output |
| --- | --- | --- |
| Photon Energy | Vacuum wavelength (nm) | Energy (eV) |
| de Broglie Wavelength | Momentum magnitude (kg·m/s) | Matter-wave wavelength (m) |

Use full internal precision, six significant figures for display, and scientific notation for extreme values. Reject invalid or numerically unreliable inputs and results. Clear stale results when the input changes.

**Fadi:** Is US3 implemented?

**Microsoft Copilot:** It appears to be implemented through both existing calculators rather than a separate component. The acceptance test is whether changing an input clears the previous result, enables calculation for a valid value and displays the new result. The inverse relationships must also be correct.

**Outcome:** Three implemented stories were defined and subsequently accepted following manual review. The detailed requirements are in [User Stories](user-stories.md), [App Roles](app-roles.md) and [Jobs To Be Done](jobs-to-be-done.md).

## 4. Technical and Design Direction

**Fadi:** I want a modern, colorful and polished interface, but it should remain simple. Let's use React and TypeScript with the agreed stack.

**Microsoft Copilot:** React, TypeScript, Vite, Vitest and plain CSS provide a proportionate solution. The calculations can run entirely in the browser. Separate the physics, validation and formatting logic from presentation. Two tabs and clear input and result panels should make the interface easy to navigate.

**Fadi:** I want to keep unnecessary complexity out of the product.

**Outcome:** Fadi approved the architecture and visual direction. GitHub Copilot in VS Code, using GPT-6.1 Terra, wrote the application code. Microsoft Copilot assisted with product planning, technical recommendations and review.

## 5. Product Review and Refinement

**Microsoft Copilot:** Passing calculation tests is not enough to establish educational quality. We can improve the explanations of inverse relationships and distinguish scientifically invalid inputs from numerical limitations.

**Fadi:** I agree.

**Microsoft Copilot:** The refinement should preserve the existing formulas, units, precision and layout. Explain why zero and negative inputs are invalid, and describe numerical underflow or overflow as limitations rather than physical errors.

**Implementation direction (condensed from the proposed agent prompt):**

> Improve the educational explanations and validation messages. Explain the inverse relationships with simple examples. Distinguish scientific errors from numerical limitations. Update the existing acceptance criteria and affected tests without adding features or changing the architecture. Run the full tests and production build.

**Outcome:** The coding agent reported 118 passing tests and a successful production build, with story statuses unchanged pending human acceptance.

**Fadi:** All tests passed, but I noticed that the main subtitle focuses only on light. The calculator is not serving light alone.

**Microsoft Copilot:** I initially interpreted this as a scientific explanation issue. The actual concern is the product subtitle: “A little more clarity on the nature of light.” It does not represent the matter-wave calculator. Alternatives include “Explore quantum physics, one calculation at a time” and “Discover the physics behind every calculation.”

**Fadi:** “Discover the physics behind every calculation.” This is better.

**Microsoft Copilot:** That tagline better represents both calculators. We should record it as a content refinement, not a functional defect.

**Fadi:** Let's keep the existing app name. Should we exchange the order of the energy and wavelength calculators?

**Microsoft Copilot:** I recommend keeping the order. The two calculations are independent; matter-wave wavelength is not generally interchangeable with photon wavelength in the photon energy equation.

**Outcome:** QuantumLab retained its name and tab order. The subtitle was updated and Fadi confirmed the retest.

## 6. Manual Acceptance Testing

**Fadi:** Should my observations be recorded somewhere, such as a testing file?

**Microsoft Copilot:** Yes. A lightweight manual testing document can connect each test to a user story and record the expected result, actual result and status. The AI can prepare the checklist, but actual manual results must come from your testing.

**Fadi:** I'll do all the tests and update you with the results.

**Microsoft Copilot:** The checklist covers scientific reference cases, invalid and extreme inputs, educational explanations, recalculation, keyboard accessibility and responsive layouts.

**Fadi:** All tests passed. I also noticed the subtitle issue. I want the manual testing document updated with that observation, and I think the improved invalid-input messages should be recorded as well.

**Microsoft Copilot:** We should record those two quality refinements and their verification separately from functional failures. Keep the original acceptance criteria and avoid inventing evidence.

**Outcome:** Fadi personally confirmed 20/20 manual tests passed and verified the revised subtitle. The coding agent updated the documentation and marked US1–US3 Implemented. See [Manual Testing](manual-testing.md).

## 7. Independent Technical Verification

**Microsoft Copilot:** To simulate a reviewer’s experience, create an isolated copy without installed dependencies or generated build files, then install, test, build and start the application there.

**Fadi:** I ran the verification commands. The isolated copy contains 19 files with no copy failures, and the dependency, build and Git directories are excluded.

**Fadi:** Installation completed successfully: 141 packages installed, zero reported vulnerabilities, and exit code 0.

**Microsoft Copilot:** The esbuild install-script warning has not blocked installation. We should check actual behavior before changing security settings.

**Fadi:** The tests passed: 89 physics tests and 29 application tests, 118 in total. The test exit code is 0. The production build also passed, with exit code 0 and `dist/index.html` present.

**Microsoft Copilot:** Complete a short browser smoke test using the isolated application rather than the original development server.

**Fadi:** Done.

**Microsoft Copilot:** The README recommends Node.js 24 LTS, but the verified environment is Node.js v26.15.0 and npm 11.21.3. Testing the recommended version would close that gap.

**Fadi:** Don't force the download. Let's try another approach. We can update the README directly to reflect the current environment. I want to make that documentation edit manually.

**Microsoft Copilot:** Keep Node.js 24 as a recommendation, explicitly state that it was not directly tested, and document the verified version rather than claiming broad compatibility.

**Fadi:** Done. Both Chrome and Edge are working.

**Outcome:** Fadi independently executed the clean-install verification and confirmed browser operation. The README was updated manually to reflect the verified environment. No application code was manually edited.

## 8. Scope Management and Future Growth

**Fadi:** What if we add another user story related to the Schrödinger equation, but leave it unimplemented to indicate future growth? Should we display a Coming Soon tab, or is that not best practice?

**Microsoft Copilot:** A future story is useful, but an unfinished tab would introduce a nonfunctional control. The Schrödinger equation is a differential equation, so a focused extension would be calculating quantized energy levels for a particle in a one-dimensional infinite potential well.

**Fadi:** Okay. I will add the story manually to the product documentation rather than asking the coding agent to implement it.

**Microsoft Copilot:** US4 can describe the particle-in-a-box energy levels, the effect of confinement and quantum number, and meaningful input validation. Mark it Not implemented and keep it outside the current product scope.

**Fadi:** Done. Should we add a separate product philosophy file or include it in the README?

**Microsoft Copilot:** Include it in the README. A separate file would add unnecessary documentation. Future calculations, visualizations, simulations and educational content can remain potential directions rather than delivery commitments.

**Outcome:** Fadi added US4 manually, retained a fully functional two-calculator interface and approved the product philosophy in the README. The current scope remains focused on the verified learning experience.
