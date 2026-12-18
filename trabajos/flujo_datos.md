# Flujo de datos (pares def-uso, todos-los-usos)

**IFT 401 B - Diseño de pruebas, control de calidad y mantenimiento**  
**Equipo: Daniel Sozoranga**  

**Hipótesis inicial:** Creemos que la variable descuento de la linea 7 (descuento = descuento + 5) causa el total negativo, porque el VIP resta 5 fijos y con subtotal muy bajo el descuento supera al subtotal.



## 1. Clasificación def/uso: 19/19 correctas


## 2. Pares du (descuento, envio): 11/11 correctos



## 3. Suite de pruebas (4 casos) - ramas 6/6 - todos-los-usos 16/16

- Caso 1: subtotal=100, cupon="PROMO10", es_vip=True -> total=85.00 - camino 1-2-3-4-5-6-7-8-9-10-11
- Caso 2: subtotal=20, cupon="", es_vip=False -> total=23.00 - camino 1-2-3-4-6-8-10-11
- Caso 3: subtotal=1, cupon="", es_vip=True -> total=-1.00 - camino 1-2-3-4-6-7-8-10-11
- Caso 4: subtotal=100, cupon="PROMO10", es_vip=False -> total=90.00 - camino 1-2-3-4-5-6-8-9-10-11
- Pares sin cubrir: ninguno
- Violación de la regla: sí, caso 3


## 4. Debrief

**¿Por qué ramas no basta?:** Quedaban sin cubrir descuento@3->7, descuento@5->8 y descuento@5->10. Ramas no basta porque solo exige recorrer cada decision en verdadero y falso, no que cada definicion llegue a cada uso por un camino libre. Por ejemplo, la definicion de la linea 3 nunca llegaba a la linea 7 (hace falta sin cupon y con VIP).

**Casos mínimos:** Se necesitaron 4 casos (los 2 iniciales y 2 nuevos). No se puede quitar ninguno: hay 4 combinaciones de cupon y VIP y cada una es la unica que cubre algun par (sin cupon y VIP cubre 3->7, con cupon y sin VIP cubre 5->8 y 5->10, sin cupon y sin VIP cubre 3->8, con cupon y VIP cubre 5->7).

**Total negativo:** Si. Entrada subtotal=1, cupon vacio, es_vip=True da total=-1.00 por el camino 1-2-3-4-6-7-8-10-11. Lo produce el par du descuento@7->10 (tambien 7->8): el VIP resta 5 fijos y con subtotal menor a 2 el descuento supera al subtotal mas el envio.

**Contraste con la hipótesis:** Si acertamos: la variable es descuento y la linea es la 7 (descuento = descuento + 5). El defecto es que el descuento VIP es fijo y no se limita al subtotal.
