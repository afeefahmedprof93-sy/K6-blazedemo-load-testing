import { get } from '../utils/httpClient.js';
import { checkStatus } from '../utils/checks.js';
import { homepageDuration } from '../utils/metrics.js';

export function homepageTest() {
  const start = Date.now();
  const res = get('/');
  homepageDuration.add(Date.now() - start);
  checkStatus(res);
}
