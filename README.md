# ECOS · La niña que nadie recuerda

**Historia principal (index.html, diciembre 2026):** una sola historia cinematográfica de ~12 minutos.
2025 (la mansión, Nochebuena) → linterna para encontrar el reloj → rascar la foto de Clara → girar el reloj hasta 1989 →
mamá y la llamada desde 2025 → Clara y la pulsera → 1975 con la abuela (buscar la cinta) → decisión a las 11:58 → 3 finales.
Voces reales de ElevenLabs (`vo/timeline/es`), música suave (`mus/q`), anuncios solo con los SDK reales de CrazyGames/Poki en pausas naturales.

Otras historias (menú «Más historias», `mas.html`):
- `mansion.html` — La casa en cuatro épocas (escape room 1890/1955/2025/2090, minijuegos, modos extra).
- `vida.html` — La vida que pudiste vivir (aventura de decisiones de ChatGPT, v11).

---

# ECOS · Cambia el pasado. Descubre las consecuencias.

Aventura cinematográfica de viajes en el tiempo para navegador (móvil y ordenador), en español e inglés.

- **Capítulo 1 · La mansión** — la mansión Valcárcel en 1890, 1955, 2025 y 2090.
- **Capítulo 2 · Los veranos que olvidamos** — 1975, 1985 y 1995.
- **Más modos** — retrato de época, Eco del día, recreativos, habla con ECO, cápsula de tu año, modo dúo.

## Archivos
- `index.html` — motor principal, capítulo 1, minijuegos, Ecos, giro final, anuncios (CrazyGames/Poki).
- `c2.js` — capítulo 2 y motor de escenas pintadas.
- `fear.js` — capa de suspense y miedo.
- `clara.js` — Clara (compañera), escenas vivas y carga de SDK de anuncios.
- `extras.js` — «Más modos».
- `img/`, `mus/`, `vo/` — imágenes, música y voces (ElevenLabs).

Para jugar en local: sirve la carpeta con cualquier servidor web estático y abre `index.html`.

## Edición cinematográfica V2

Esta versión integra la compañera Clara del capítulo 1 con nuevas conversaciones y recuerdos del capítulo 2, objetivos progresivos, pistas gratuitas, encuadre adaptativo y subtítulos más legibles. Se preservan las escenas, voces, música y modos originales.

- `cinematic.css` / `cinematic.js`: presentación y encuadre adaptativo.
- `img/memories/`: imágenes provisionales para recuerdos opcionales.
- `JUGAR.html`: versión para abrir desde una carpeta descomprimida, con el código JavaScript integrado; necesita las carpetas de recursos.
- `build_local.py`: regenera JUGAR.html al editar el juego.
- `LEEME.txt`: instrucciones y limitaciones.

**Versión de trabajo:** validación de sintaxis JavaScript realizada; pendiente prueba completa en navegador y validación de SDK con anuncios reales. Sin SDK, no se muestran anuncios simulados. Las nuevas conversaciones del segundo capítulo usan síntesis de voz del navegador.

## V3 · La llamada y los recuerdos vivos

- Llamada de 1975 convertida en un primer plano interactivo, con dos respuestas y una promesa persistente que reaparece al final.
- Televisor antiguo manipulable: tres señales, incluida una transmisión temporal opcional.
- La fotografía familiar pasa de incompleta a restaurada con una revelación visual.
- Tres Ecos narrativos independientes de la cadena de puzles, conservados en el museo.
- Correcciones de encuadre del menú y de la ejecución de minijuegos cuando se cierran con Escape.
- La cinta VHS cuenta el misterio con planos de las escenas, efectos analógicos, subtítulos, pausa y rebobinado. Se mantiene la locución original.
- Nueva fotografía de la familia, generada específicamente para el juego.

## V4 · La última Nochebuena
Nueva apertura cinematográfica de la mansión, dos imágenes originales (fachada y reloj de bolsillo), cuerda accesible por gesto o botón, fisura temporal manipulable, fotografía imposible de 1955, caja fuerte con rueda y entrada directa, recuerdos fotográficos. Reiniciar la mansión no borra el capítulo de los veranos. Se mantienen los puzles y finales originales; esta es la primera fase de renovación, no una reconstrucción de todas las salas.

## V5 · Decisiones y consecuencias
Nochebuena interactiva (1955): escuchar a Aurora, huir o rescatar al niño. Hay desenlaces de rescate, supervivencia con pérdida y muerte ficticia con recuerdos y punto de control. El resultado cambia el archivo de 1985 visto desde 2025 y puede habilitar el cuarto final junto a tres Ecos. La prueba del menú no modifica la partida ni muestra anuncios; el capítulo completo conserva su progresión.

## V6 · La televisión de los 80
El salón de 1985 muestra una emisión retro animada. La televisión y el acceso de prueba del menú abren cuatro canales: tres artistas ficticios (Lucía Neón, Marco Estrella y Rocío del Sur) y la señal ficticia ECO. Los efectos de cámara, luz, CRT y el modo radio usan tres instrumentales originales, reproducibles con `make_retro_music.py`. No contiene grabaciones comerciales, emisiones originales ni voces de los artistas. Antes del lanzamiento comercial, comprobar los permisos de uso de imagen de los famosos o sustituirlos por personajes ficticios. El canal ECO puede registrar un recuerdo en el capítulo 2, sin modificar la progresión principal.

## V7 · Voces
Entrada narrada con el archivo de voz grabada `vo/n_intro2.mp3` ya presente en el proyecto. El menú y la primera indicación del vestíbulo no hablan automáticamente. Las voces grabadas se conservan; los diálogos sin grabación tienen subtítulos y la narración del sistema es opcional desde Ajustes. Se cancela correctamente la narración cuando el jugador entra, silencia o cambia de escena. Para incorporar nuevos audios de ElevenLabs, exportarlos como MP3 e integrarlos en `vo/`; nunca guardar una clave de API en GitHub Pages.

### V8
- Prólogo interactivo: una llamada de 1955, con una decisión que afecta al rescate.
- Cristal ámbar recuperable sin bloqueo, incluso en partidas guardadas.

### V9 · El verano que no existió
Nueva aventura principal de decisiones en cuatro épocas (1975, 1989, 1995 y 2025). Cuatro finales alcanzables; el final de la tercera línea exige la promesa, la servilleta y la cinta. La aventura guarda su estado separadamente de la mansión y el capítulo retro. Música original y efectos, movimientos de cámara sobre imágenes cinematográficas, interfaz bilingüe. Los anuncios de plataforma solo se solicitan en descansos entre partidas cuando hay SDK; GitHub Pages no simula anuncios.

### V10 · La vida que no viviste
El segundo episodio continúa desde los finales del primer episodio que conservan una línea temporal. 1995, 1989 y 2025; amistad, familia y una cinta VHS imposible. Tres nuevos desenlaces, siete en total. El archivo de partida conserva los finales anteriores. Guiones de voz originales y reproductor de diálogos opcional; las grabaciones todavía requieren la autorización de ElevenLabs. Ver [VOCES-ELEVENLABS.md](VOCES-ELEVENLABS.md).
