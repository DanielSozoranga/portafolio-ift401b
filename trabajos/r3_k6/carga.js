// Prueba de carga: ¿cumple el SLA con 50 usuarios simultaneos?
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 10 },   // calentamiento
    { duration: '1m', target: 50 },    // subir hasta la carga esperada del viernes negro
    { duration: '30s', target: 0 },    // bajada
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],  // SLA: el 95 % de las peticiones en menos de 500 ms
    http_req_failed: ['rate<0.01'],    // SLA: menos del 1 % de errores
  },
};

const BASE = __ENV.BASE_URL || 'http://localhost:5000';
const JSON_HDR = { headers: { 'Content-Type': 'application/json' } };

export default function () {
  const cat = http.get(`${BASE}/api/catalogo`);
  check(cat, { 'catalogo responde 200': (r) => r.status === 200 });

  const carrito = { subtotal: Math.round(Math.random() * 120 * 100) / 100, cupon: Math.random() < 0.3 ? 'PROMO10' : '', es_vip: Math.random() < 0.2 };
  const pago = http.post(`${BASE}/api/checkout`, JSON.stringify(carrito), JSON_HDR);
  check(pago, { 'checkout responde 200': (r) => r.status === 200 });

  sleep(1);                            // tiempo de reflexion del usuario
}

