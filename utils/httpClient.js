import http from 'k6/http';
import { config } from '../config/env.js';

export function get(url, params = {}) {
  return http.get(`${config.baseUrl}${url}`, params);
}

export function post(url, body, params = {}) {
  return http.post(`${config.baseUrl}${url}`, body, params);
}
