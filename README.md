# DiscretaLab — Matemática Discreta Interactiva

Plataforma educativa en español del proyecto de proyección social de la Carrera Profesional de Matemática de la Universidad Nacional Santiago Antúnez de Mayolo. Huaraz, Áncash, Perú — 2026.

## Abrir con doble clic

Abre `index.html` en la carpeta del proyecto. Te dirigirá automáticamente a `dist-portable/index.html`, una versión autónoma con JavaScript, estilos y fuentes matemáticas integrados.

También puedes copiar únicamente `dist-portable/index.html` a otra carpeta o memoria USB y abrirlo en Edge, Chrome o Firefox. No requiere Node.js, conexión a Internet ni un servidor. La persistencia de preferencias bajo `file://` depende del navegador; la aplicación funciona aunque el almacenamiento esté bloqueado.

## Desarrollo

Requiere Node.js compatible con Vite 7 (20.19+ o 22.12+).

```powershell
npm.cmd install
npm.cmd run dev
```

Abre la dirección que imprime Vite y conserva la terminal abierta. Se utiliza `npm.cmd` para evitar restricciones de ejecución de `npm.ps1` en PowerShell.

## Comprobar y compilar

```powershell
npm.cmd test
npm.cmd run build
npm.cmd run build:portable
node scripts/test-portable.mjs
```

- `dist/`: salida web para Vercel, Netlify o GitHub Pages. Comando de compilación: `npm run build`; directorio de publicación: `dist`.
- `dist-portable/index.html`: versión autónoma para doble clic. Regenerar después de modificar el código.
- Las rutas usan hash (`#/grafos`, etc.) para admitir navegación en archivos locales y alojamiento estático sin reescrituras del servidor.
- Las pruebas con JSDOM verifican navegación, pestañas, tema, corrección de prácticas, progreso y menú. No sustituyen una revisión visual en un navegador real.

## Organización

- `src/components/`: estructura general, iconos e ilustraciones SVG.
- `src/pages/`: portada, laboratorio reutilizable, acerca del proyecto y guía.
- `src/data/`: información matemática y lectura validada del progreso.
- `src/context/`: preferencias de tema.
- `src/styles/`: identidad visual y adaptación responsive.
- `scripts/`: generación autónoma y pruebas de comportamiento.

## Funcionalidades

Portada inspirada en la referencia, navegación persistente, cuatro laboratorios, modo claro/oscuro, menú móvil, fórmulas KaTeX, navegación de pestañas por teclado, movimiento reducido y una práctica inicial con corrección inmediata por laboratorio.

Dependencias principales: React, Vite, TypeScript, React Router, Lucide React, Framer Motion y KaTeX. Estilos CSS propios. JSDOM se utiliza únicamente para pruebas.

## Laboratorio de Teoría de Grafos

La ruta `#/grafos` incorpora un módulo independiente en `src/features/graph-theory/`:

- Diez unidades, índice, progreso, definiciones, demostraciones, atlas visual de 19 tipos y actividades de exploración.
- Editor SVG: crear, mover, renombrar y eliminar vértices/aristas; colores; selección múltiple; dirección; pesos (incluido cero); lazos y paralelas; zoom; ajuste; pantalla completa; historial de 60 cambios.
- Hasta 24 vértices y 160 aristas. Los generadores visuales usan hasta 16 vértices; el bipartito permite dos partes de hasta 8.
- Propiedades reales: grados, secuencia, conectividad débil/fuerte, componentes, ciclos, bipartición, densidad simple, puentes, articulaciones y criterios de Euler.
- Matrices de adyacencia, incidencia y pesos; listas y conjuntos; copia y edición simétrica de la adyacencia simple no dirigida.
- Dijkstra, BFS, DFS, Prim, Kruskal, Hierholzer y coloración voraz con instantáneas reproducibles. Pausa, velocidad, avance, retroceso, reinicio y resultado final. Cambiar el grafo detiene y reinicia la ejecución; salir de Experimenta la pausa.
- Banco de 36 ejercicios, 12 por nivel, variantes calculadas, pistas y resoluciones. Selección de vértices/aristas, matrices, recorridos, construcción, coloración, preguntas, ordenación y relación de conceptos.
- Ocho misiones: Huaraz conectado, siete puentes, Huaraz limpio, Huaraz digital, turista, horarios, comunicaciones y construcción. Datos locales explícitamente simulados.
- Progreso local, historial de intentos, XP, estrellas, niveles y ocho medallas. La XP de una misión se basa en su mejor puntuación y no se acumula al repetirla. Las resoluciones consultadas producen intentos asistidos, que no dominan automáticamente un ejercicio.
- Guardado/recuperación local de grafos, importación JSON validada y exportación JSON/SVG.

### Convenciones matemáticas

En no dirigido, un lazo suma 2 al grado y a la diagonal de adyacencia. En dirigido suma 1 de entrada y 1 de salida. La incidencia dirigida usa −1 al salir y +1 al entrar, por lo que un lazo genera una columna cero. En la matriz de pesos `∅` significa ausencia y `0` es una arista de costo cero; entre paralelas se muestra el mínimo. La regularidad dirigida del panel se refiere explícitamente al grado total. La bipartición se estudia en el subyacente no dirigido.

Dijkstra rechaza pesos negativos cuando se usan ponderaciones. Prim y Kruskal aceptan pesos negativos, requieren no dirigido ponderado y generan un bosque mínimo si hay varias componentes. Los criterios de Euler se aplican al soporte (vértices de grado no nulo). Para el grafo sin vértices no se afirma conectividad ni recorrido euleriano; un vértice aislado admite el recorrido trivial.

### Pruebas del módulo

```powershell
npm.cmd test
npm.cmd run test:graphs
npm.cmd run build
npm.cmd run build:portable
npm.cmd run test:portable
```

Las pruebas matemáticas recorren las 1.024 estructuras simples de cinco vértices, comparan caminos mínimos con Floyd–Warshall y árboles mínimos con enumeración exhaustiva en casos pequeños. Verifican además lazos, paralelas, direcciones, pesos cero/negativos, inalcanzabilidad, generadores y respuestas de cuatro variantes de cada uno de los 36 ejercicios. Las pruebas de interfaz comprueban el editor, Dijkstra, prácticas, recompensa de Huaraz conectado y los otros laboratorios.

### Límites y ampliaciones

- Hamilton se busca exactamente hasta 9 vértices mediante retroceso; el límite se muestra en la interfaz. No se usan condiciones de grado como prueba definitiva.
- La coloración es voraz: no se calcula el número cromático exacto. No se implementa una prueba automática de planaridad.
- Las actividades de cada unidad reutilizan el lienzo y las propiedades; no hay un simulador exclusivo para cada definición ni un tutor de demostraciones formales.
- La exportación gráfica disponible es SVG. No hay exportación PNG.
- Se usan estructuras sencillas para la visualización educativa; la unidad 9 explica las complejidades de esta implementación y el costo adicional de las instantáneas.
- Los simuladores y retos de Conjuntos y Combinatoria continúan pendientes. Lógica dispone del módulo descrito a continuación. No se incluyen autenticación, base de datos ni backend.

### Verificación de esta entrega

Se completaron 46 comprobaciones de interfaz, 21 grupos de pruebas matemáticas y la prueba de arranque/navegación/tema del HTML autónomo. Las comparaciones exhaustivas se limitan a los tamaños pequeños descritos arriba; no constituyen una prueba formal de todos los algoritmos.

La revisión visual de la entrega de Grafos cubrió Aprende y Experimenta, incluida una ventana estrecha. Practica y Desafíos de Grafos se recorren mediante las pruebas funcionales con JSDOM. La revisión posterior de Lógica se describe abajo.

## Laboratorio de Lógica Proposicional

Abre **Lógica Proposicional** desde Inicio o el menú lateral (`#/logica`). El módulo vive en `src/features/propositional-logic/`; la portada y los otros laboratorios conservan su navegación.

- **Aprende:** 15 unidades con objetivos, definiciones, ejemplos resueltos, contraejemplos, justificaciones, actividades, leyes y bibliografía. Las unidades estudiadas se guardan localmente.
- **Experimenta:** once herramientas: evaluador, tablas, árbol sintáctico, equivalencias, simplificación, formas normales, argumentos, deducciones, circuitos, Karnaugh y SAT. El editor incluye teclado matemático, historial y mensajes de sintaxis. Las tablas incluyen columnas intermedias, selección de filas, V/F o 1/0, filtros, práctica de celdas y CSV. La evaluación dispone de reproductor por pasos.
- **Circuitos:** entradas, constantes, NOT, AND, OR, XOR, NAND, NOR, XNOR y salidas/LED; movimiento, conexión por puertos o selectores, edición, borrado y deshacer/rehacer. Evaluación topológica, diagnóstico de ciclos, conexiones faltantes y señales múltiples. Expresiones de salida, tabla conjunta, conversión desde AST, diez ejemplos, semisumador, sumador completo y exportación JSON/SVG.
- **Practica:** 45 ejercicios, quince por nivel, filtros por unidad y dificultad, variantes cuando procede, pistas, soluciones e historial. Se comparan fórmulas semánticamente y se exige además la forma sintáctica cuando la consigna la requiere. Los circuitos se comparan por sus funciones, no por sus dibujos. Cada ejercicio concede 20 XP una sola vez si se resuelve sin revelar solución ni segunda pista.
- **Desafíos:** doce misiones: detective, verdaderos/mentirosos, iluminación de Huaraz, acceso, alarma, reducción de circuitos, tribunal, escape de seis salas, programación, leyes, sumadores y horarios SAT. Se verifican modelos, equivalencias, reglas o funciones completas según la misión. Las recompensas guardan el mejor resultado, sin acumular por repeticiones.

### Motor, convenciones y archivos

`engine/logic.ts` tokeniza, analiza con Pratt y construye un AST; no usa `eval` ni `Function`. Precedencia: ¬ > ∧ > ∨ > ⊕ > → > ↔. La implicación asocia a la derecha; los demás binarios, a la izquierda. Admite también `!`, `&`, `&&`, `|`, `||`, `->`, `<->` y constantes V/F, true/false, 1/0 y ⊤/⊥. `v` minúscula es una variable. Las tablas enumeran V antes de F; los mapas usan Gray y 0 antes de 1. Las fórmulas constantes tienen una sola asignación vacía.

`engine/transformations.ts` implementa 27 leyes, reescritura con sustitución uniforme y comprobación semántica, formas normales y nueve reglas de inferencia. `engine/circuits.ts` valida y evalúa circuitos; `engine/karnaugh.ts` valida grupos rectangulares, potencias de dos y adyacencia entre bordes. Los componentes comparten estos motores. `data/course.ts`, `data/exercises.ts`, `components/` y `useLogicProgress.ts` separan contenido, evaluación, interfaz y persistencia. `LogicPage.tsx` y `logic.css` integran la ruta y la presentación; `App.tsx` registra la ruta. También se actualizaron Guía/Acerca, los scripts y ambas compilaciones.

Claves de almacenamiento propias: `discretalab-logic-progress`, `discretalab-logic-expressions` y `discretalab-logic-circuit`. Importar valida datos antes de aplicarlos. Exporta JSON para conservar trabajos fuera del navegador. La aplicación sigue operando si el almacenamiento está bloqueado.

### Comprobaciones de Lógica

```powershell
npm.cmd run test:logic
npm.cmd run test:logic-ui
npm.cmd test
npm.cmd run test:graphs
npm.cmd run build
npm.cmd run build:portable
npm.cmd run test:portable
```

Las pruebas matemáticas reúnen 17 grupos: tablas esperadas independientes para todos los conectivos; precedencia y errores; constantes y límites; las 27 leyes; formas normales estructural y semánticamente correctas; validez y vacuidad; las nueve reglas; todas las compuertas; los diez ejemplos; semisumador y sumador completo contra la suma entera en todas las filas; ciclos, conexiones inválidas y ausentes; las 16 funciones de Karnaugh de dos variables y bordes de cuatro variables; las 45 soluciones con tres variantes y respuestas incorrectas.

Las pruebas de interacción reúnen 51 comprobaciones: las cuatro pestañas, las 15 unidades, las once herramientas, las interfaces de los 45 ejercicios y las doce misiones; verifican además soluciones de diez misiones, guardado, temas, teclado y ausencia de acumulación artificial de XP. Pasan las 43 comprobaciones generales y los 21 grupos de Grafos. La prueba del HTML portable abre portada, Grafos y Lógica desde `file://`, usa un simulador y cambia de tema con almacenamiento bloqueado.

La revisión visual real en Edge del HTML autónomo cubrió **Aprende, Experimenta, Practica y Desafíos**, el editor de expresiones, el lienzo de circuitos, ventana estrecha y modo oscuro. No se realizaron pruebas en teléfonos físicos. El HTML autónomo incorpora código, CSS y fuentes y ocupa aproximadamente 2,31 MB. La compilación web conserva un aviso de tamaño del paquete JavaScript; no impide la compilación.

### Límites y ampliaciones pendientes

- Lógica clásica proposicional: hasta ocho variables, 4.000 caracteres, 512 nodos y 32 niveles en las fórmulas de entrada. No hay lógica de predicados, temporal ni difusa.
- SAT usa enumeración exhaustiva; no se implementa DPLL ni un árbol gráfico de búsqueda SAT. El árbol gráfico disponible es el sintáctico de expresiones.
- Las formas normales se limitan a cinco variables y 512 nodos de expansión. La simplificación termina en un máximo de 40 pasos y no garantiza una expresión mínima global. Karnaugh acepta agrupaciones válidas de dos a cuatro variables; el estudiante elige los grupos, sin minimizador global automático.
- Circuitos combinacionales acíclicos: hasta 64 componentes y 128 conexiones. No se modelan reloj, memoria, retardos eléctricos ni circuitos secuenciales. La exportación gráfica es SVG, no PNG. El guardado local conserva un circuito; JSON permite mantener varios archivos.
- El escape de seis salas funciona sin temporizador; las salas en curso no se restauran al desmontar la misión. No hay rankings, insignias especializadas, sincronización entre dispositivos ni cuentas. XP, nivel, lecciones, intentos y misiones completadas sí persisten cuando el navegador lo permite.
- Las actividades reutilizan los motores y editores; no hay un tutor que califique demostraciones matemáticas libres. Los resultados de las pruebas son evidencia para los casos enumerados, no una verificación formal del programa completo.

