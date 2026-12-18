# Lecciones aprendidas · IFT 401 B

## Daniel Sozoranga

### ¿Qué técnica de prueba les resultó más útil y por qué?

La ejecución simbólica, junto con el flujo de datos. El flujo de datos me llevó a sospechar de la variable `descuento` (línea 7) y la ejecución simbólica me dio la condición exacta de cada camino de `total_pagar`. Así vi que el total negativo solo ocurre con cliente VIP y subtotal menor que 2,22 con el cupón, o menor que 2 sin él. No basta con "probar mucho": cada camino se puede escribir como una condición y se puede decidir si es factible o no.

### ¿Qué defecto o resultado les sorprendió durante el semestre?

Que se puede cumplir todos-los-usos (16/16) con valores como 20 o 100 sin que ninguna prueba falle, aunque el defecto estaba ahí. La cobertura completa no significa que el código esté bien. También me sorprendió el sistema de citas en el testing exploratorio: cualquiera veía los datos de los pacientes sin iniciar sesión y otra web podía cancelar citas, pero no logré reservar dos veces el mismo horario. Y en k6, 606 de 609 errores de la corrida de estrés no eran de la tienda: Windows se había quedado sin puertos TCP.

### ¿Qué harían distinto si empezaran el curso de nuevo?

Guardaría cada informe en un repositorio desde el primer taller, con su README y el pipeline desde el inicio, en lugar de dejar los archivos sueltos en mi computadora y tener que reunirlos al final. También probaría los casos límite desde el principio, y no al final: en el testing exploratorio no pude probar el límite de 24 horas porque no controlé el reloj.

### ¿Cómo usaron la IA en el curso y en qué momento decidieron no confiar en ella?

La usé para entender técnicas, ejecutar los talleres y revisar código; en la auditoría de McCabe y cobertura quedaron documentados los prompts en `docs/prompts.md`. No confié en ella cuando el resultado parecía bueno pero no estaba demostrado. En ejecución simbólica concluí que no aceptaría una suite generada por IA solo por su cobertura, sino que revisaría que haya una entrada para cada camino y que se prueben los bordes. En k6, no acepté el 3,46 % de errores tal cual: lo comprobé contra el registro del servidor, que mostraba solo 3 errores 503 reales en esa corrida, y repetí la prueba.
