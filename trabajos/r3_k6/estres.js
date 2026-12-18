// Prueba de estres: ¿donde se rompe el sistema?
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 50 },
    { duration: '30s', target: 100 },
    { duration: '30s', target: 150 },
    { duration: '30s', target: 200 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],
    http_req_failed: ['rate<0.01'],
  },
};

const BASE = __ENV.BASE_URL || 'http://localhost:5000';
const JSON_HDR = { headers: { 'Content-Type': 'application/json' } };

export default function () {
  http.get(`${BASE}/api/catalogo`);
  const pago = http.post(`${BASE}/api/checkout`, JSON.stringify({ subtotal: 40, cupon: '', es_vip: false }), JSON_HDR);
  check(pago, { 'checkout responde 200': (r) => r.status === 200 });
  sleep(1);
}

