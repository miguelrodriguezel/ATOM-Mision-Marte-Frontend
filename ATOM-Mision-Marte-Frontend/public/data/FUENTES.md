# ATOM: procedencia de datos y límites de simulación

## Dataset integrado
NASA Planetary Data System, Geosciences Node. MGS MOLA Science Team (David E. Smith, NASA Goddard).
Dataset: MGS-M-MOLA-5-MEGDR-L3-V1.0. DOI: https://doi.org/10.17189/1519460
Producto: MEGT90N000EB.IMG, versión 2.0, creado 2003-04-03.
Catálogo: https://pds-geosciences.wustl.edu/missions/mgs/megdr.html
Binario original: https://pds-geosciences.wustl.edu/mgs/urn-nasa-pds-mgs_mola_topography_derived/meg016/megt90n000eb.img
Etiqueta original: https://pds-geosciences.wustl.edu/mgs/urn-nasa-pds-mgs_mola_topography_derived/meg016/megt90n000eb.lbl
SHA-256 del binario completo: d18d9b9ab8c5516d02e157dd2cde0f1d0d160c21940e953ba22391269a545e7b

Descarga verificada durante esta actualización (14 de noviembre de 2026, hora de México).
Archivo original de 33.177.600 bytes. Enteros con signo de 16 bits big endian, 2880 filas y 5760 columnas.
Cada valor es elevación en metros respecto del areoide MOLA, no altura sobre el terreno local.
Resolución 16 píxeles por grado, aproximadamente 3,705 km por celda en el ecuador.
El producto incluye valores interpolados donde no hubo observaciones. No identifica obstáculos a escala de un rover.

## Recorte reproducible
Filas 1120 a 1160 y columnas 1200 a 1280, índices desde cero: 41 × 81 valores.
Centros: latitud = 90 - (fila + 0,5)/16; longitud este = (columna + 0,5)/16.
Región alrededor de Jezero, no una reconstrucción exacta de su cráter ni de la ruta de Perseverance.
JSON distribuido: mola-jezero.json. Se conserva la etiqueta original como megt90n000eb.lbl.
Reproducir desde la raíz del proyecto: python scripts/extract_mola.py (descarga 33 MB a .cache/mola).

## Cómo afecta al juego
src/expedition.ts interpola bilinealmente el recorte. La función relief normaliza el rango regional
[-3808, 631] m al intervalo [-0,5, 1,3] metros del mundo del juego. Se comprime el espacio horizontal
regional a 42 × 40 unidades. La franja de servicio z=11 se nivela parcialmente de forma artificial.
src/map.ts comparte esta altura entre navegación y terreno 3D. El mapa de planificación colorea las mismas elevaciones.
Las pendientes del terreno transformado reducen tracción y aumentan consumo. No son pendientes reales utilizables para navegación.
Las rocas, rutas propuestas, polvo, estaciones, temperaturas no modeladas, daños, energía, combustible,
tiempos y presupuesto son parámetros ficticios de jugabilidad. No se integraron capas reales de clima, minerales o radiación.

## Ciencia histórica
Perseverance: aterrizaje el 18 de febrero de 2021 y objetivos científicos:
https://www.nasa.gov/news-release/touchdown-nasas-mars-perseverance-rover-safely-lands-on-red-planet/
Ingenuity: primer vuelo el 19 de abril de 2021:
https://www.nasa.gov/news-release/nasas-ingenuity-mars-helicopter-succeeds-in-historic-first-flight/
Hechos de Marte: https://science.nasa.gov/mars/facts/

## Ficción y créditos
ATOM, Vega, Base Aurora, el dron de rescate y la avería/reparación de Perseverance son ficción educativa.
No existe una base humana de Marte representada como hecho real. El módulo prepara una futura tripulación ficticia.
IA utilizada: OpenAI Codex para asistencia en código, textos, pruebas y diseño procedural de modelos 3D.
No se añadieron imágenes generadas por IA. Las capturas son del videojuego.
Tecnología: Angular, Three.js (MIT), Node.js y Express. NASA no patrocina ni avala este juego.
Autoría y nombre del equipo deben completarse por los participantes antes de entregar.


## Eventos y audio de exploración
Tormentas periódicas, daño por exposición, refugios, calor del motor y kits son mecánicas ficticias.
No constituyen un pronóstico meteorológico ni un modelo térmico de NASA.
Audio procedural creado con Web Audio: ruido filtrado para el viento y oscilación para el motor.
No se incorporaron grabaciones, canciones ni imágenes externas en esta ampliación.


## Fenómenos con referencias oficiales (consulta: 14 de noviembre de 2026)
Se añadieron observaciones didácticas sobre remolinos, sismos, frío nocturno y polvo en paneles.
Las fichas de la bitácora y fenomenos-nasa.json distinguen el hecho histórico y la adaptación.
Referencias: NASA/JPL, Perseverance Captures Dust-Filled Martian Whirlwind (29 septiembre 2023);
NASA/JPL, InSight Records Monster Quake (9 mayo 2022); NASA, It's Cold on Mars (2 abril 2021);
NASA/JPL, InSight's Robotic Arm Helps Remove Solar Panel Dust (3 junio 2021).
Los enlaces exactos están en las fichas descargables. La vibración del sismo no representa una medición real y no recibe una magnitud numérica.
El estudio sísmico real lo realizó el sismómetro de InSight. El instrumento de ATOM es ficticio.
La noche no usa una curva térmica medida y los remolinos no siguen una trayectoria observada de Jezero.
La limpieza con cepillo de ATOM no reproduce el ensayo de arena y viento de InSight.
Perseverance usa MMRTG: https://www.jpl.nasa.gov/news/press_kits/mars_2020/landing/mission/spacecraft/power/
