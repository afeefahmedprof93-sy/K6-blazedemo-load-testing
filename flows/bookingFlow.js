import { get, post } from '../utils/httpClient.js';
import { checkStatus } from '../utils/checks.js';
import { extractFlightId } from '../utils/parser.js';
import { bookingFlowDuration } from '../utils/metrics.js';
import { SharedArray } from 'k6/data';

// Load ONLY arrays into SharedArray
const routes = new SharedArray('routes', function () {
  return JSON.parse(open('../data/bookingData.json')).routes;
});

const users = new SharedArray('users', function () {
  return JSON.parse(open('../data/bookingData.json')).users;
});

export function bookingFlowTest() {
  const start = Date.now();

  const route = routes[Math.floor(Math.random() * routes.length)];
  const user  = users[Math.floor(Math.random() * users.length)];

  let res = get('/');
  checkStatus(res);

  res = post('/reserve.php', {
    fromPort: route.fromPort,
    toPort: route.toPort,
  });
  checkStatus(res);

  const flightId = extractFlightId(res.body);

  res = post('/purchase.php', {
    flight: flightId,
    price: route.price,
    airline: route.airline,
    fromPort: route.fromPort,
    toPort: route.toPort,
  });
  checkStatus(res);

  res = post('/confirmation.php', {
    inputName: user.name,
    creditCardNumber: user.card,
  });

  bookingFlowDuration.add(Date.now() - start);
  checkStatus(res);
}
