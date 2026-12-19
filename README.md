# Portafolio técnico · IFT 401 B · Equipo Grupo 3

**Integrantes:** Daniel Sozoranga

## Nuestra historia en una línea

Aprendimos a diseñar pruebas con técnica, a encontrar y explicar defectos (como el total negativo del cliente VIP) con flujo de datos y ejecución simbólica, y a medir con k6 si el sistema cumple un SLA bajo carga.

## Trabajos del semestre

| # | Trabajo | Técnica aplicada | Enlace |
|---|---|---|---|
| 1 | Pruebas de caja negra y caja blanca | Particiones, valores límite | [taller_caja_negra_repo](https://github.com/DanielSozoranga/taller_caja_negra_repo) |
| 2 | STLC y pipelines de CI/CD | Ciclo de vida, integración continua | [taller_caja_negra_repo](https://github.com/DanielSozoranga/taller_caja_negra_repo) (`semana-2/`, `.github/workflows/ci_pipeline.yml`) |
| 3 | Modelado combinatorio y all-pairs | Pairwise, PICT/ACTS | [taller4](https://github.com/DanielSozoranga/taller4) · [control-calidad-qa](https://github.com/DanielSozoranga/control-calidad-qa) |
| 4 | McCabe y cobertura de código | Complejidad ciclomática, cobertura | [sistema-citas-auditoria](https://github.com/DanielSozoranga/sistema-citas-auditoria) · [auditoria_ia_mccabe](https://github.com/DanielSozoranga/auditoria_ia_mccabe) (versión Node) |
| 5 | Mutation testing | Puntuación de mutación | [sistema-citas-auditoria](https://github.com/DanielSozoranga/sistema-citas-auditoria) (PIT) · [auditoria_ia_mccabe](https://github.com/DanielSozoranga/auditoria_ia_mccabe) (Stryker) |
| 6 | Laboratorio de regresión móvil | Appium, matriz de compatibilidad | [regresion-mercamovil](https://github.com/DanielSozoranga/regresion-mercamovil) |
| 7 | Auditoría de ReservaLab | WCAG, OWASP, SRE | [aseguramiento-calidad-software](https://github.com/DanielSozoranga/aseguramiento-calidad-software/tree/main/clase16) (`clase16/INFORME_AUDITORIA.md`) |
| 8 | Plan de pruebas y matriz de riesgos | IEEE 829 / ISO 29119, RBT | Matriz de riesgos del Taller 9 (documento original no incluido); adaptada y ajustada al sistema de citas en [R1](trabajos/r1.md) |
| 9 | R1 · Testing exploratorio | Charters, SBTM | [trabajos/r1.md](trabajos/r1.md) |
| 10 | Flujo de datos | Pares def-uso, todos-los-usos | [trabajos/flujo_datos.md](trabajos/flujo_datos.md) |
| 11 | R2 · Ejecución simbólica | Condición de camino, factibilidad | [trabajos/r2.md](trabajos/r2.md) |
| 12 | R3 · Rendimiento con k6 | Carga, estrés, ley de Little | [trabajos/r3.md](trabajos/r3.md) |

## Evidencia técnica

- Pipeline: [GitHub Actions de sistema-citas-auditoria](https://github.com/DanielSozoranga/sistema-citas-auditoria/actions) (workflow `CI`: compila, corre estilo y pruebas, SpotBugs, cobertura y mutación con PIT)
- Reporte de cobertura: JaCoCo y PIT se generan en cada ejecución del pipeline y se guardan como artefacto `reportes` (237 KB). Captura de la última ejecución exitosa: [evidencia/pipeline_ci_reportes.jpg](evidencia/pipeline_ci_reportes.jpg) · [ver la ejecución](https://github.com/DanielSozoranga/sistema-citas-auditoria/actions/runs/47461136360).

## Lecciones aprendidas

Ver [LECCIONES_APRENDIDAS.md](LECCIONES_APRENDIDAS.md)
