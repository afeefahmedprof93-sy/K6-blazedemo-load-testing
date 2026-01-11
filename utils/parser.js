import { parseHTML } from 'k6/html';

export function extractFlightId(html) {
  const doc = parseHTML(html);
  const flightInput = doc.find('input[name="flight"]').first();
  return flightInput.attr('value');
}
