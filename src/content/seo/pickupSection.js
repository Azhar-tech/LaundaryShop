import { PICKUP_HOWTO_INTRO, PICKUP_HOWTO_NAME, PICKUP_STEPS } from '../pickupSteps.js';

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Visible "How pickup & delivery works" section. Must stay in sync with the HowTo JSON-LD:
 * both are generated from PICKUP_STEPS.
 */
export function buildPickupSectionHtml({ id = 'pickup' } = {}) {
  const steps = PICKUP_STEPS.map(
    (step) => `<div class="step">
          <h3>${esc(step.name)}</h3>
          <p>${esc(step.text)}</p>
        </div>`,
  ).join('\n        ');

  return `
  <section class="section" id="${id}" aria-labelledby="${id}-heading">
    <div class="container">
      <div class="section-head">
        <div class="h-left">
          <span class="eyebrow">Pickup &amp; delivery</span>
          <h2 id="${id}-heading">${esc(PICKUP_HOWTO_NAME)}</h2>
        </div>
        <p class="lede" style="max-width:42ch">${esc(PICKUP_HOWTO_INTRO)}</p>
      </div>
      <div class="steps steps-5">
        ${steps}
      </div>
    </div>
  </section>`;
}
