# ATOM — Guion de exposición (aproximadamente 3–5 minutos)

## 1. Presentación
Somos el equipo de ATOM: Misión Marte. Nuestro proyecto es un videojuego educativo en primera persona.
El jugador controla un robot que debe llegar a Marte, explorar el terreno y reparar un rover.
La aventura es ficticia y utiliza un conjunto de datos real de NASA para construir el relieve regional.

## 2. Problema y público
Queremos ayudar a estudiantes a comprender decisiones de ingeniería espacial: una misión tiene límites
de masa, energía y recursos. En ATOM esas restricciones producen efectos visibles. Si llevamos una
batería mayor, aumenta la autonomía, pero también el peso. Si elegimos un camino con polvo y pendientes,
gastamos más energía y podemos dañar el robot. El objetivo educativo es que el jugador pueda explicar
por qué tomó una decisión y qué consecuencia tuvo. Aún no medimos resultados de aprendizaje en un aula.

## 3. Cinco escenarios
La aventura empieza en un laboratorio terrestre, con una ingeniera que comprueba el robot.
Allí elegimos el equipo respetando un límite ficticio de 26 kilos y un presupuesto de 100 créditos.
Después viajamos en una nave, elegimos la zona de llegada y frenamos vigilando el combustible.
En la cuenca marciana analizamos muestras y activamos un relé. Podemos elegir una ruta directa o
una ruta más larga con estaciones. Luego atravesamos un cañón, recuperamos archivos y encontramos
al rover. Finalmente aislamos la avería, ajustamos el mecanismo y verificamos la reparación.

## 4. Demostración de decisiones
Aquí mostramos cómo el juego bloquea una carga excesiva. Ahora comparamos dos rutas en el mapa:
el camino directo atraviesa una zona de polvo, mientras que el camino de estaciones facilita la
recarga y permite preparar una base ficticia. El sensor cartográfico mejora la recompensa científica
y el actuador de precisión hace más rápida la reparación. Estas elecciones permiten repetir la partida
con una estrategia diferente. Los valores de consumo y presupuesto son reglas del juego.

## 5. Datos NASA
Integramos el producto MEGT90N000EB, versión 2.0, del instrumento MOLA de Mars Global Surveyor,
archivado en NASA PDS. Extraemos 41 por 81 muestras de elevación de una región alrededor de Jezero.
Conservamos su etiqueta y el hash del archivo original, y entregamos un programa para repetir la extracción.
La altura cambia el terreno y el mapa de planificación. Es un producto regional de unos 3,7 kilómetros
por celda, así que no permite conocer las piedras por las que pasaría un rover. Comprimimos la escala
y normalizamos la elevación para jugar. Los obstáculos, el polvo y las rutas son ficticios.

## 6. Descubrimiento y soporte de base
Las terminales recuperadas desbloquean registros con fuentes oficiales sobre Perseverance, MOLA e Ingenuity.
La bitácora distingue esos hechos de nuestra ficción. También construimos un módulo opcional para una
futura tripulación: conectar energía solar, estabilizar el oxígeno y recircular el agua de un invernadero.
Sus reservas disminuyen mientras resolvemos la actividad y podemos reintentar si se agotan.
Al terminar descargamos un informe que conserva nuestro equipo, ruta y descubrimientos.

## 7. Tecnología y límites
El prototipo funciona en navegador con Angular y Three.js, y Node.js registra resultados en la versión local.
Se puede usar teclado, controles táctiles y la distribución estándar de Xbox. El progreso se conserva
en el navegador. Utilizamos OpenAI Codex como asistencia en código, redacción, pruebas y diseño procedural.
Las capturas muestran el videojuego. No afirmamos que NASA lo patrocine ni que sea un simulador operacional.
Nuestro siguiente paso educativo sería probarlo con estudiantes y evaluar si pueden explicar mejor
las consecuencias de sus decisiones después de jugar.

## Antes de entregar
- Completar nombre del equipo, integrantes y reto seleccionado según las bases vigentes.
- Comprobar con los organizadores que se permite este proyecto y la forma de declarar trabajo previo.
- Confirmar que los jueces pueden abrir el enlace sin una cuenta autorizada. El despliegue actual conserva su acceso privado.
- Elegir un solo enlace de demo según la guía: la presentación tiene siete diapositivas en inglés.
- Mantener las fuentes y la declaración de IA. No se ha enviado ninguna inscripción o entrega.
