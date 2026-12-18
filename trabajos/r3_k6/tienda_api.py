"""
API de practica - Tienda UIDE (IFT 401 B, taller de rendimiento)
Ejecutar:   python tienda_api.py
Con mas conexiones a la base de datos:
   Windows PowerShell:  $env:POOL=4; python tienda_api.py
   macOS / Linux:       POOL=4 python tienda_api.py
"""
import os
import random
import threading
import time

from flask import Flask, jsonify, request

app = Flask(__name__)

POOL = int(os.environ.get("POOL", "1"))          # conexiones disponibles a la "base de datos"
pool_bd = threading.BoundedSemaphore(POOL)

CATALOGO = [{"id": i, "nombre": f"Producto {i}", "precio": round(5 + i * 1.75, 2)}
            for i in range(1, 41)]


def total_pagar(subtotal, cupon, es_vip):
    envio = 3
    descuento = 0
    if cupon == "PROMO10":
        descuento = subtotal * 0.10
    if es_vip:
        descuento = descuento + 5
    descuento = min(descuento, subtotal)          # correccion A de la sesion del viernes
    if subtotal - descuento >= 50:
        envio = 0
    return round(subtotal - descuento + envio, 2)


def consulta_bd(segundos):
    """Simula una consulta que ocupa una conexion del pool mientras dura."""
    if not pool_bd.acquire(timeout=3):            # espera maxima por una conexion libre
        return False
    try:
        time.sleep(segundos)
    finally:
        pool_bd.release()
    return True


@app.get("/api/salud")
def salud():
    return jsonify(ok=True, pool=POOL)


@app.get("/api/catalogo")
def catalogo():
    time.sleep(0.01)                              # lectura desde cache
    return jsonify(CATALOGO)


@app.post("/api/checkout")
def checkout():
    datos = request.get_json(silent=True) or {}
    subtotal = float(datos.get("subtotal", 0))
    # reservar stock y registrar el pedido: necesita una conexion a la base de datos
    if not consulta_bd(random.uniform(0.04, 0.07)):
        return jsonify(error="base de datos saturada"), 503
    total = total_pagar(subtotal, datos.get("cupon", ""), bool(datos.get("es_vip", False)))
    return jsonify(total=total)


if __name__ == "__main__":
    print(f"Tienda UIDE escuchando en http://localhost:5000  (POOL={POOL})")
    app.run(port=5000, threaded=True)

