import { options } from '../config/options.js';
import { homepageTest } from '../requests/homepage.js';
import { browseFlightsTest } from '../requests/browseFlights.js';
import { bookingFlowTest } from '../flows/bookingFlow.js';
export { handleSummary } from '../utils/summary.js';


export { options };

// Smoke
export function smoke() {
  homepageTest();
}

// Load
export function load() {
  browseFlightsTest();
}

// Stress
export function stress() {
  bookingFlowTest();
}
