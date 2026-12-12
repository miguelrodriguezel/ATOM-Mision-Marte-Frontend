# ATOM: Misión Marte (Frontend)

Juego educativo 3D en primera persona con cinco mapas y control de Xbox. Este repositorio contiene la parte visual
(Angular + Three.js). El servidor que registra puntajes está en el repositorio ATOM-Mision-Marte-Backend.

## Requisitos
Node.js 24 (o una versión compatible con Angular 21) y npm.

## Ejecutar en Windows
Abre INICIAR-JUEGO.cmd o usa PowerShell dentro de la carpeta del proyecto:

```powershell
npm.cmd install
npm.cmd run build
npm.cmd start
```

Abre http://localhost:3000. La compilación necesita internet (descarga las fuentes de Google Fonts).
Sin el backend, el resultado final se guarda solo en el navegador.

## Expedición
En Tierra configura batería, sensor, herramienta y protección dentro de 26 kg y 100 créditos.
La masa añade consumo, la batería extendida aumenta autonomía, el sensor cartográfico mejora el escaneo y
la recompensa científica, el actuador acelera y facilita la reparación, y la protección reduce daño.
Después de las pruebas, elige un lugar de descenso. Mantén Espacio o LT para frenar, vigilando el combustible.
En Marte el mapa M permite elegir una guía directa o la ruta de estaciones. Puedes cambiarla mientras exploras.
Analiza una muestra, activa el relé y alcanza la salida. El módulo B es opcional: estabiliza energía, oxígeno y agua.
En el cañón recupera las terminales y el dron para desbloquear los tres registros de la bitácora J.
Encuentra y diagnostica al rover y completa la reparación. El informe final se puede descargar en JSON.

## Controles
WASD/flechas: conducir. Arrastrar ratón: mirar. Doble clic: capturar ratón. Esc: liberarlo.
E: interactuar. Shift: impulso. F: escáner. 1/2/3: sensor/llave/solar. Espacio: salto o freno en descenso.
Tab: misión. M: mapa. J: bitácora. P: pausa.
Xbox: stick izquierdo conducir, derecho mirar, A saltar/aceptar, X interactuar, Y escanear,
LB/RB herramientas, RT impulso, LT freno, Menú pausa, Vista misión, cruceta navegar, B volver.
Los nuevos menús funcionan con cruceta y A. No se verificó con un mando físico en esta actualización.

## Datos y límites
Se integra un recorte real NASA PDS MOLA de 41 × 81 elevaciones.
Lee public/data/FUENTES.md para origen, SHA-256, conversión y límites. Relieve comprimido, ruta de servicio
nivelada y riesgos ficticios. No es un simulador de ingeniería ni navegación operacional.
La reparación del rover y la base son ficción, diferenciadas de los registros históricos NASA.

## Verificar
```powershell
node --import ./tests/resolve-ts.mjs --test tests/*.test.mjs
npm.cmd run build
```
Node 24 permite las pruebas TypeScript con el resolvedor incluido. El juego se compila normalmente mediante Angular.
El progreso se guarda en el navegador. El registro de puntajes en servidor está en el repositorio ATOM-Mision-Marte-Backend; sin él, el juego guarda el resultado localmente.

## Presentación
/presentacion.html incluye siete diapositivas en inglés, con fuentes y declaración de IA.
El paquete de entrega incluye un guion de exposición de 3–5 minutos en español.
La versión hospedada conserva el acceso existente. Antes de enviarla a jueces, el propietario debe habilitar
el acceso necesario y comprobarla sin sesión. No se envió el proyecto a ninguna convocatoria.


## Cielo y taller interactivo
El cielo usa un degradado atmosférico procedural, halo solar y bruma. El taller tiene cielo de atardecer
y estrellas decorativas. La iluminación es artística, sin pretensión de simular la astronomía de una fecha real.
Desde el inicio, Taller de reparación permite practicar sin reemplazar el progreso de la campaña.
Escanea tres componentes, aísla la alimentación y acopla la llave. Acierta tres aprietes dentro de la zona verde
(E, clic o A en el menú Xbox). Reconecta C, A y B. Ejecuta la prueba y observa el movimiento del brazo.
Los errores tienen una penalización pequeña y permiten reintentar. El actuador preciso amplía la tolerancia.


## Exploración con eventos
En los mapas de Marte aparecen frentes de polvo con aviso previo. Disminuyen la visibilidad, ralentizan
ligeramente el avance y reducen la recarga solar fuera de los refugios. Los techos solares marcados ⌂
protegen de la exposición. La tormenta pasa por sí sola y no bloquea el recorrido.
El impulso (Shift o RT) acumula calor. Al llegar al límite se desactiva hasta enfriarse.
El porcentaje representa una escala ficticia de calor, no una temperatura medida.
H, el botón ✚ o cruceta arriba (durante exploración) aplican un kit que recupera hasta 30 puntos de integridad.
Cada campaña comienza con un kit. El dron rescatado entrega otro, hasta un máximo de tres.
La bitácora J contiene tres desafíos: analizar todas las muestras, recuperar todos los registros y
acumular ocho segundos de refugio durante polvo intenso. Otorgan puntos una sola vez y guardan su progreso.
Completar las muestras también entrega un kit. El motor y viento tienen sonido sintetizado opcional,
activable desde el inicio o la pausa. Se silencian al pausar, abrir una pantalla de misión o salir al inicio.
No se usan grabaciones externas ni música protegida.
Los fenómenos tienen fuentes documentadas cuando se indica en la bitácora; su frecuencia, escala, calor, daños y recompensas son reglas de juego.
El relieve regional MOLA y los hechos históricos mantienen las fuentes descritas en public/data/FUENTES.md.


## Orientación y balizas
F o Y ejecutan un pulso de escáner y muestran hasta cuatro señales cercanas. El sensor básico alcanza
12 metros del juego y el cartográfico 22. La lectura muestra distancia y dirección respecto de la cámara.
Q o cruceta derecha cambian el objetivo y mantienen la guía visible. Si el pulso terminó, Q inicia otro
escaneo y consume energía. También se puede tocar una lectura para fijarla. B del mando cierra la guía.
B del teclado, cruceta abajo o el botón △ colocan una baliza visible en el terreno y el radar.
Hay tres balizas reutilizables en total: al colocar una cuarta se retira la más antigua.
No se duplican en el mismo punto. El mapa M permite retirarlas todas. Las balizas y el objetivo se guardan.
La pausa permite elegir Cámara estable para desactivar la inclinación, oscilación y ampliación del campo
de visión al conducir. Esta preferencia persiste entre sesiones y no cambia los controles.
Las distancias pertenecen al mundo comprimido del videojuego, no a una ruta real de Marte.


## Fenómenos documentados por NASA
La bitácora incluye cuatro fichas con fuente oficial y una sección separada que explica la adaptación.
No se reproducen mediciones meteorológicas ni sísmicas reales en vivo.

- Remolino de polvo: columna de partículas que cruza el mapa. Durante su aparición, usa F/Y o el botón
  Observar desde 3–7 metros del mundo del juego y mantén el alcance dos segundos.
- Sismo: vibración suave, sin derrumbes ni daños automáticos. Usa F/Y o Registrar durante el evento
  y no conduzcas tres segundos. Cámara estable elimina la vibración visual.
- Noche fría: el cielo oscurece y aparecen estrellas. El calefactor consume una pequeña reserva.
  El panel deja de generar. Puedes usar la batería ficticia de los refugios o esperar al amanecer.
- Polvo en el panel: se acumula con tormentas y cerca de remolinos y reduce la recarga.
  Detente y usa C, cruceta izquierda o Limpiar. La limpieza tarda tres segundos y se cancela al conducir.
  Un cepillo procedural se muestra sobre el panel de ATOM. Este mecanismo es ficticio.

La primera observación de cada ficha concede 50 puntos y se guarda. El frío se registra automáticamente
al experimentarlo y el panel al completar la primera limpieza. El informe JSON incluye las fichas y fuentes.
Un ciclo de eventos de 160 segundos es una regla de juego, no la duración de un sol ni una predicción.
Un sol marciano dura aproximadamente 24 horas y 39 minutos (NASA Mars Facts).
Escalas de remolino, sensibilidad del instrumento, energía, refugios y tiempos son simplificados.
Perseverance recibe energía de un MMRTG. El panel solar y el robot ATOM son ficticios.

Fuentes:
https://www.nasa.gov/missions/mars-2020-perseverance/perseverance-rover/nasas-perseverance-captures-dust-filled-martian-whirlwind/
https://www.nasa.gov/missions/insight/nasas-insight-records-monster-quake-on-mars/
https://science.nasa.gov/blog/its-cold-on-mars/
https://science.nasa.gov/resource/insights-robotic-arm-helps-remove-solar-panel-dust-trickles-sand-in-the-wind/
https://www.jpl.nasa.gov/news/press_kits/mars_2020/landing/mission/spacecraft/power/
https://science.nasa.gov/mars/facts/

Desde el inicio, Laboratorio de Marte permite activar demostraciones controladas de los cuatro fenómenos. Conserva la campaña guardada y permite repetir las observaciones sin esperar ciclos. Salir restaura el inicio de la campaña.

## Guía de misión y puntos seguros
La campaña muestra el objetivo obligatorio pendiente con dirección, distancia y un marcador 3D.
Con menos de 18% de batería, la guía conduce al refugio más cercano si estás fuera de uno.
No calcula una ruta libre de obstáculos: sigue siendo necesario elegir el camino con el mapa.
El laboratorio de fenómenos mantiene su propia demostración y no muestra esta guía de campaña.
La pausa permite ocultar la guía. Al acercarte al centro de un refugio se guarda un punto de recuperación.
Rescate vuelve a ese punto y detiene salto, impulso, limpieza y observaciones en curso.
La guía y el punto se conservan al recargar; los avisos distinguen noche, polvo y batería del refugio.

## Lectura y cámara
Los textos de objetivos, mensajes, escáner y taller son más grandes por defecto.
En Pausa puedes ampliar otro 18% el texto, activar alto contraste para el HUD y
elegir sensibilidad suave, normal o rápida para ratón y stick derecho.
Estas preferencias se guardan en atom-accessibility de forma independiente de la campaña,
también desde los modos de práctica. Los mensajes largos pueden durar hasta ocho segundos.

## Preparación y descenso con más detalle
El laboratorio incorpora suelo modular, ventanas de observación, servidores, telemetría,
técnicos animados y brazos de mantenimiento. Cada prueba se realiza junto a su consola
marcada 01, 02 o 03; la guía indica dirección y distancia. El carril central permanece libre.
La cabina añade asientos, paneles, iluminación y conducciones. El crucero comprimido dura
aproximadamente 16 segundos y muestra fases de aproximación. Marte utiliza una superficie
procedural artística, no una imagen ni geografía observada por NASA.
El descenso muestra relieve exterior en movimiento vertical, resplandor atmosférico,
chorros al frenar y polvo de contacto. Son efectos de representación, no física validada.
Los indicadores de estación pasan de pendiente a activo y completado según las pruebas.
La cámara estable reduce la oscilación de los efectos. La dificultad del frenado no cambia.
