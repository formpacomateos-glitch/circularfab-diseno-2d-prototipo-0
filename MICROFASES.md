# Registro de microfases — Diseño 2D v0.6 (estado M12)

## Cierre

- `v0.6` queda cerrada como primera versión demostrable: prototipo completo y navegable con seis experiencias, 25 actividades prácticas y 38 recursos materializados (13 PNG y 25 SVG).
- El contrato declara 900 minutos contractuales provisionales; no representa un calendario de sesiones ni una validación pedagógica.
- Se conservan todas las versiones anteriores. M11 no desarrolló contenidos nuevos ni repitió auditorías anteriores.

## Historial

| Fase | Estado | Evidencia y límites |
|---|---|---|
| M0–M3 · Base y Experiencia 1 | Conservadas | 5 actividades de Inkscape heredadas de v0.5. |
| M4 · Verificación técnica v0.4 | Heredada con salvedades | Quedaron pendientes `bloques/*/alumno/app.js`, los textos internos heredados (`data/bloque*.js`, `script.js`), avisos de `slide 1` en `auditor_curso.py` y la reejecución tras las últimas ediciones. No se reabrieron en M10 ni M11. |
| M5 · Revisión y piloto | **Abierta** | Sin sesiones con participantes ni validación pedagógica; no se considera completada por el cierre del prototipo. |
| M6 · Experiencia 2 | Conservada | 5 actividades de IA opcional y vectorización. |
| M7 · Experiencia 3 | Conservada | 3 actividades digitales de vinilo. |
| M8 · Experiencia 4 | Conservada | 5 actividades digitales para corte y grabado láser. |
| M9 · Experiencia 5 | Conservada | 3 actividades digitales de fotograbado; comprobaciones previas aprovechadas sin repetir auditorías. |
| M10 · Experiencia 6 | Completada y verificada | 4 actividades prácticas de proyecto personal (`proyecto-eleccion-definicion`, `proyecto-diseno-capas`, `proyecto-preparacion-archivos`, `proyecto-propuesta-revision`), 4 PNG y 4 SVG originales comprobados y acceso desde portada verificado. |
| M11 · Cierre de la primera versión demostrable | Completada | 6 experiencias accesibles desde la portada, 25 actividades prácticas y 38 recursos consolidados en el estado; commit local exclusivo de `v0.6` y tag anotado `diseno-2d-v0.6`. |
| M12 · Corrección de la identidad corporativa | Ejecutada; pendiente de revisión visual humana | Fuentes oficiales de EduSDK consultadas como autoridad; portada y 25 actividades reutilizan tokens y componentes `cf-*`; CSS propio retirado; arnés visual adaptado sin fallos funcionales en cuatro escenarios; comparación pendiente y sin commit ni tag nuevos. |

## Composición final

- Experiencia 1 · Fundamentos de diseño vectorial con Inkscape: 5 actividades, recursos heredados.
- Experiencia 2 · Inteligencia artificial y vectorización: 5 actividades, recursos heredados.
- Experiencia 3 · Diseño digital para vinilo: 3 actividades, recursos heredados.
- Experiencia 4 · Diseño digital para corte y grabado láser: 5 actividades, recursos heredados.
- Experiencia 5 · Transforma fotografías en grabados: 3 actividades, recursos heredados.
- Experiencia 6 · Fabrica tu propio proyecto: 4 actividades, 4 PNG y 4 SVG originales; EcoTech solo como ejemplo opcional.
- Total: 25 actividades prácticas y 38 recursos en `recursos/` (13 PNG y 25 SVG).

## Comprobación de cierre M11

- La portada contiene seis tarjetas de experiencia y seis enlaces a las primeras actividades de cada experiencia.
- Los seis destinos (`primeros-pasos`, `ia-diseno`, `vinilo-superficie`, `laser-pieza-corte`, `fotograbado-retrato-tramado`, `proyecto-eleccion-definicion`) existen localmente y responden `200` por HTTP en `127.0.0.1:8770`.
- Se reutilizan las evidencias de M9 y M10 documentadas; no se repitieron auditorías ni comprobaciones de versiones anteriores.
- Se verifica la composición final de 25 actividades y 38 recursos sobre la versión cerrada.

## Prototipo frente a validación

- **Prototipo completo:** `v0.6` está generada, consolidada, navegable, accesible desde la portada y cerrada localmente con commit y tag.
- **Validación pedagógica pendiente:** M5 sigue abierta; no hay revisión de la especialista, pruebas con participantes, apertura sistemática en Inkscape ni decisión técnica local de materiales, orientación, marcas, tolerancias y formatos finales.

## Incidencias pendientes

- `bloques/*/alumno/app.js` sobrescribe `navAula` con `'Experiencia'` y muestra `'Experiencia practica'`.
- `data/bloque*.js` y `script.js` conservan textos internos heredados (`Bloque X`, `'Experiencia'`).
- `auditor_curso.py` reporta huellas de plantilla legado (`slide 1`) en bloques con HTML propio; no se repitió esa auditoría en M10 ni M11.
- Incidencias no bloqueantes para declarar el prototipo completo; quedan documentadas para la revisión técnica posterior.

## Corrección de identidad M12

- Autoridad consultada: `design-system/IDENTIDAD_PORTADAS.md`, `design-system/README.md`, `design-system/components/README.md`, `design-system/components/component-contracts.md`, contratos de componentes y plantillas oficiales de `generador-curso` y `generador-bloques-base`. No se modificó el núcleo de EduSDK.
- Se retiró `assets/experiencias.css` y todas sus referencias. No se creó un sistema CSS alternativo; los estilos visibles vuelven a `tokens.css`, `semantic-tokens.css`, `components.css`, `bloque-theme.css` y `style.css`, todos locales y derivados del SDK.
- La portada usa `cf-topbar`, `cf-nav`, `cf-brand`, `cf-center-hero`, `cf-course__journey`, `cf-course__card-grid`, `cf-card`, `cf-chip`, `cf-button` y `cf-corp-band`; la navegación enlaza con las seis experiencias y el CTA con la primera actividad.
- Las 25 actividades usan el patrón corporativo de cabecera, navegación y tema; las páginas con plantilla propia se convirtieron a componentes `cf-*` y se conservaron sus textos pedagógicos.
- Arnés: copia temporal de `visual-harness/run.mjs`, sin tocar el original ni usar `--approve`, apuntando a `v0.6` y adaptada a 6 tarjetas de experiencia, 31 tarjetas totales y composición `solo-circular-fab`.
- Resultado automático: 0 errores JS, 0 recursos fallidos, sin desbordamiento horizontal, trama cargada, logo oficial visible, alineación ±2 px y rejillas de 4 columnas en escritorio y 1 en móvil.
- Evidencia: [`evidencia-visual-m12/report.md`](evidencia-visual-m12/report.md), `report.json` y cuatro candidatas PNG. La comparación sigue en `PENDIENTE_APROBACION_HUMANA`; la percepción visual no ha sido aceptada.

## Cierre local

- M11: commit local exclusivo de `Cursos/diseno-2d-fabricacion-digital-v0.6`.
- M11: tag anotado `diseno-2d-v0.6`.
- M12: sin commit ni tag nuevos hasta superar la revisión visual humana.
- Sin push ni publicación.

URL local: `http://127.0.0.1:8770/inicio.html`.
