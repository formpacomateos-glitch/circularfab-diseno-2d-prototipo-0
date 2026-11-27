# Diseño 2D para la Fabricación Digital 2027

Curso generado con Circular FAB desde un contrato pedagógico local.

## Puesta en marcha

Abre `inicio.html` en un navegador moderno. El curso funciona con sus recursos locales y no necesita la carpeta EduSDK después de generarse.

## Estructura y alcance

- [Contexto canónico del curso](PROJECT_CANONICAL_CONTEXT.md): decisiones y recorrido derivados del contrato.
- [Instrucciones para agentes](AGENTS.md): entrada, fuentes y verificaciones aplicables.
- [Estado inicial](ESTADO.md): evidencia generada, pendientes y siguiente paso.
- `contrato-pedagogico.json`: fuente de verdad del perfil, público, duración, resultado, recorrido y recursos seleccionados.
- `inicio.html` e `index.html`: portada y entrada del curso.
- `bloques/<id>/`: experiencias generadas, con sus datos y manifiestos de selección.
- `assets/`: dependencias locales de identidad y runtime distribuidas por el generador.

El contenido pedagógico validado se completa después de la generación. La ausencia de un recurso no seleccionado es correcta y aparece como `NO_APLICA` en la evidencia del bloque.
