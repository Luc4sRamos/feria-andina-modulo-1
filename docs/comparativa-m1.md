# Comparativa M1 · calcularTotal

## Herramientas usadas
- Herramienta A: Github Copilot - Copilot Fusion
- Herramienta B: Antigravity - Gemini 4 Hydrogen

## Comparación
| Criterio | Herramienta A | Herramienta B |
|---|---|---|
| Tiempo hasta una versión aceptable | 6 minutos | 7 minutos |
| Correcciones necesarias | Asegurar de que se documente el codigo | - |
| Tests (¿pasan? ¿cubren casos borde?) | Si pasa, cubre unicamente los casos dichos en el prompt | Si pasa, preguntó si tambien debe validar el rango del descuento y precio no negativo |
| Fidelidad a AGENTS.md | Si | Si |

## Qué acepté, qué corregí y por qué
Acepte el acceso a la ruta del proyecto, la instalación del package.json y al uso de comandos npm. No fue necesario corregir nada, solo asegurar de que se tuviera en cuenta el AGENTS.md y la documentacion del codigo

## Un caso borde que el prompt no contemplaba
La validación del precio que no debe ser negativo y el rango del descuento debe estar entre los valores del 0 y 1. Antigravity se ofrecio a cubrirlo pero le dije que unicamente haga estrictamente lo que diga el prompt.

## Para qué tarea usaría cada herramienta
El github copilot es comodo para hacer preguntas y predecir codigo, mientras el antygravity parece cubrir casos no contemplados en el prompt en la planificación que puede ser útil.