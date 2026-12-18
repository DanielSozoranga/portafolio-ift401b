// Prueba de humo: ¿funciona con 1 usuario?
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { vus: 1, duration: '15s' };
const BASE = __ENV.BASE_URL || 'http://localhost:5000';

export default function () {
  const r = http.post(`${BASE}/api/checkout`, JSON.stringify({ subtotal: 1, cupon: '', es_vip: true }), { headers: { 'Content-Type': 'application/json' } });
  check(r, {
    'checkout responde 200': (x) => x.status === 200,
    'total nunca negativo': (x) => x.json('total') >= 0,
  });
  sleep(1);
}

