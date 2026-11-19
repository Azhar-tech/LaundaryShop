import { SITE_URL } from './constants.js';
import { PICKUP_HOWTO_INTRO, PICKUP_HOWTO_NAME, PICKUP_STEPS } from '../content/pickupSteps.js';

/**
 * HowTo markup for "How pickup & delivery works". Step names and text come from the same
 * PICKUP_STEPS the visible section renders, so they match word for word.
 *
 * @param {string} path page that shows the section, e.g. `/services`
 * @param {string} [anchor] id of the visible section
 */
export function getPickupHowToJsonLd(path, anchor = 'pickup') {
  const url = `${SITE_URL}${path === '/' ? '/' : path}#${anchor}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: PICKUP_HOWTO_NAME,
    description: PICKUP_HOWTO_INTRO,
    step: PICKUP_STEPS.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
      url,
    })),
  };
}
