import { thresholds } from './thresholds.js';
import { smokeScenario } from '../scenarios/smoke.scenario.js';
import { loadScenario } from '../scenarios/load.scenario.js';
import { stressScenario } from '../scenarios/stress.scenario.js';

export const options = {
  scenarios: {
    smoke: smokeScenario,
    load: loadScenario,
    stress: stressScenario,
  },
  thresholds,
};
