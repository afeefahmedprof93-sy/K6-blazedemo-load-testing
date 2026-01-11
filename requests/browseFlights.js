import { get, post } from '../utils/httpClient.js';
import { checkStatus } from '../utils/checks.js';
import { browseFlightsDuration } from '../utils/metrics.js';
import { SharedArray } from 'k6/data';

// Load ONLY arrays into SharedArray
const routes = new SharedArray('routes', function () {
  return JSON.parse(open('../data/bookingData.json')).routes;
});

const users = new SharedArray('users', function () {
  return JSON.parse(open('../data/bookingData.json')).users;
});

export function browseFlightsTest() {
  const start = Date.now();
  const route = routes[Math.floor(Math.random() * routes.length)];
 
  let res = get('/');
  checkStatus(res);
 
  res = post('/reserve.php', {
    fromPort: route.fromPort,
    toPort: route.toPort,
  });
  
  browseFlightsDuration.add(Date.now() - start);
  checkStatus(res);
}
