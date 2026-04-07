/**
 * race-widget — entry point.
 * Registers the <race-calendar> custom element.
 */
export { RaceCalendar } from './race-calendar.js';

// Auto-register the custom element
import { RaceCalendar } from './race-calendar.js';
if (!customElements.get('race-calendar')) {
  customElements.define('race-calendar', RaceCalendar);
}
