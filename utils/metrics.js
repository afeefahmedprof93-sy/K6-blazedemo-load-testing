import { Trend, Counter } from 'k6/metrics';

/**
 * Trends (response time tracking)
 */
export const homepageDuration = new Trend('homepage_duration');
export const browseFlightsDuration = new Trend('browse_flights_duration');
export const bookingFlowDuration = new Trend('booking_flow_duration');

/**
 * Counters (business success tracking)
 */
export const homepageHits = new Counter('homepage_hits');
export const browseSearchHits = new Counter('browse_search_hits');
export const successfulBookings = new Counter('successful_bookings');
