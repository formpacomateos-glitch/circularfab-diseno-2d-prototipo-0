# Estado de Diseño 2D v0.6

## M12 · Corrección de identidad corporativa

- Ejecutada la alineación visual de la portada y de las 25 actividades con los componentes oficiales de EduSDK; no se modificó el núcleo del SDK ni el contenido pedagógico.
- Retirado `assets/experiencias.css` y todas sus referencias. La interfaz usa solo `tokens.css`, `semantic-tokens.css`, `components.css`, `bloque-theme.css` y `style.css`, además de los logos y la trama oficiales.
- Portada: topbar, navegación, marca, hero centrado, rejilla de experiencias, tarjetas, botones, chips y banda corporativa según las plantillas oficiales; la navegación y el CTA apuntan a las experiencias reales.
- Páginas de actividad: cabecera y navegación corporativas, `cf-panel`, `cf-alert`, `cf-chip`, `cf-button`, `cf-card` y theme toggle canónico; se conservaron instrucciones y textos pedagógicos.
- Arnés visual: copia temporal de `visual-harness/run.mjs`, sin editar el original ni aprobar referencias. Adaptada a 6 tarjetas de experiencia, 31 tarjetas totales y composición `solo-circular-fab`.
- Comprobado en cuatro escenarios (escritorio/móvil × claro/oscuro): 0 errores JS, 0 recursos fallidos, sin desbordamiento horizontal, trama cargada, logo oficial visible, alineación ±2 px y columnas 4/1.
- Evidencia en [`evidencia-visual-m12/`](evidencia-visual-m12/): `report.md`, `report.json` y cuatro capturas candidatas. Estado de comparación: `PENDIENTE_APROBACION_HUMANA`.
- M12 no tiene commit ni tag: el commit y el tag de M11 permanecen como cierre anterior, pero no cubren estos cambios de identidad.

## Cierre M11

- Primera versión demostrable completada en `v0.6`: seis experiencias, 25 actividades prácticas, 38 recursos materializados (13 PNG y 25 SVG) y 900 minutos contractuales provisionales.
- El prototipo está completo y navegable; **no** está validado pedagógicamente. M5 permanece abierta: sin revisión de la especialista, pruebas con participantes ni validación de uso físico.
- Cierre local mediante un commit exclusivo de `Cursos/diseno-2d-fabricacion-digital-v0.6` y el tag anotado `diseno-2d-v0.6`. Sin push ni publicación.

## Evidencia

- M12: informe y candidatas del arnés en [`evidencia-visual-m12/`](evidencia-visual-m12/), con comparación pendiente de aprobación humana; no se ejecutó `--approve`.
- El historial M0–M12 queda consolidado en [`MICROFASES.md`](MICROFASES.md). Las versiones anteriores no se modificaron y no se desarrollaron contenidos nuevos en M11.
- Se aprovechan las comprobaciones documentadas de M9 y M10 sin repetir auditorías: M9 verificó la experiencia de fotograbado y M10 verificó las ocho páginas, ocho recursos nuevos y accesos de la experiencia de proyecto.
- Comprobación puntual de M11: la portada muestra seis tarjetas de experiencia y seis accesos a `inicio.html` de la primera actividad de cada experiencia; los seis destinos existen localmente y responden `200` por HTTP en el puerto `8770`.
- Las instrucciones siguen excluyendo operación, calibración y mantenimiento de maquinaria. Cualquier uso físico queda sujeto a revisión técnica.

## Incidencias pendientes heredadas de v0.4 y v0.5

- `bloques/*/alumno/app.js` sobrescribe `navAula` con `'Experiencia'` y muestra `'Experiencia practica'`.
- `data/bloque*.js` y `script.js` conservan textos internos heredados (`Bloque X`, `'Experiencia'`).
- `auditor_curso.py` reporta huellas de plantilla legado (`slide 1`) en bloques con HTML propio; no se repitió esa auditoría en M10 ni en M11.

## Pendiente

- Revisión visual humana de las cuatro candidatas de M12; la comparación automática no otorga aprobación.
- Commit y tag de M12 después de superar la revisión visual humana; el commit y el tag locales de M11 no incluyen estos cambios.
- Validación pedagógica de la especialista, pruebas con participantes (M5) y apertura de los recursos en Inkscape local.
- Definición técnica local de materiales, orientación de capas, marcas de registro, tolerancias y formatos finales.
- No hay push ni publicación; el tag y el commit de M11 son locales.

## Acceso local

`http://127.0.0.1:8770/inicio.html` (servidor activo en el puerto `8770`).

Evidencia visual de M12: `http://127.0.0.1:8770/evidencia-visual-m12/report.md`.
