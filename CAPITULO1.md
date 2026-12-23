# ECOS · Capítulo 1 «El álbum que olvida» — diseño cerrado (Claude, 23-12-2026)

Archivo: `chapter1.js` (de Claude). `index.html` solo carga el archivo y, al pulsar «Vivir otra vida», abre el capítulo 1. Al terminar, el capítulo deja la partida en el estado exacto que espera el juego de ChatGPT (`resolveClara`) y la historia continúa en la Nochevieja de 1989.

Pantalla completa, sin listas: se toca la escena. Arrastrar en horizontal = mirar alrededor. Una línea de instrucción siempre visible; pistas progresivas (40 s brillo, 90 s anillo y texto).

| # | Época | Momento | Puzle (gesto) | Resultado en la partida |
|---|---|---|---|---|
| 1 | 2025 · 23:54 | Alba se borra delante de ti y de la foto | — (voz `v17opening`) | El álbum muestra a Alba desvaneciéndose |
| 2 | 2025 | La cinta VHS que dejó Alba | **Rebobinar** girando el dedo + **ajustar el tracking** del vídeo | Voz `ch1tape`: pista 1989 · 08:12 |
| 3 | 2025 | Se va la luz | **Linterna**: encontrar el reloj junto al marco | `openingAnchor='photo'`, recuerdo `anchor` |
| 4 | → 1989 | Viaje | **Girar el reloj** con el dedo (los años bajan) | `check('child')` |
| 5 | 1989 · 08:12 | Desayuno con mamá | Elegir cómo responderle (prometer / preguntar por el reloj / quedarse en silencio) | `mum`, `mumResponse`, recuerdo `mother` |
| 6 | 1989 | Suena el teléfono de pared | Contestar (voz `ch1call`) → encontrar la nota junto al teléfono → **marcar en el teléfono de rueda** 4-5-1-2 | Voz `ch1clara` |
| 7 | 1989 · barrio | Clara | Voz `street`, te da la pulsera → **grabar la cinta**: mantener pulsado REC mientras habla (`ch1record`) | `metClara`, `tape`, recuerdos `clara`, `tape` |
| 8 | 1989 · mansión | La nota «11:55» | **Arrastrar la aguja** del reloj hasta las 11:55 (si preguntaste a mamá, ella te dejó la pista) | `clockSet` |
| 9 | 1975 · casa de la abuela | La abuela (voces `past`, `grandma`) | La foto «Nuestra canción · 95.5» → **sintonizar la radio** (voz `ch1radio`) | `secret`, recuerdo `secret` |
| 10 | 1975 · discoteca | Mamá baila antes de que nacieras | Tocar en la escena: **el vinilo del DJ** o **la foto de mamá** | `disco70Choice` (`vinyl`/`photo`), recuerdo `disco70` |
| 11 | → 1989 · 11:58 | El autobús de Clara | **45 s con cuenta atrás**: arrastrar la cinta hasta Clara (une los futuros), mantener su mano (se queda), o dejar que se vaya | `resolveClara(true,true)` / `(true,false)` / `(false,true)` |
| 12 | 2025 | El álbum, antes y después | Foto de la familia restaurada o vacía | Continúa el juego de ChatGPT en 1989 · Nochevieja |

Sonido: música por Web Audio (el volumen funciona también en iPhone), voces reales de ElevenLabs; sin voz robótica.


# Capítulo 2 «Lo que dura una canción» (mismo archivo `chapter1.js`)
| Época | Puzle (gesto) | Flags del juego |
|---|---|---|
| 31-12-1989 | **Las 12 uvas**: tocar al ritmo de cada campanada → foto de familia o cargar el reloj | `newyear` |
| 1992 · Expo | **Frío/caliente**: el reloj pita más rápido cerca de la señal (la esfera) → foto con Dani o grabar la señal | `expoChoice` |
| 1995 · videoclub | Momentos limitados (`teenTurns`): hablar con Dani, la tele con Alba (confiar/dudar), **grabar un mensaje manteniendo REC** | `daniTrust`, `phoneChoice`, `message` |
| 1995 · Valencia | **Mesa de DJ con crossfader real** entre techno y eurodance; **luz estroboscópica**: tocar a la persona cuando la luz pasa por ella | `clubMix`, `partner` |
| 1995 · 20:52 | Irte, quedarte o «escribir tu teléfono en su billete» (solo si cumpliste lo necesario) | `resolveTeen(...)` → el juego sigue en el año 2000 |

Pista entre épocas añadida al capítulo 1: el número de Clara está a medias en la pared de 1989 (4 · 1 ·) y la otra mitad grabada dentro del reloj en 2025 (· 5 · 2).


# Capítulo 3 «El museo de las vidas perdidas»
| Época | Puzle (gesto) | Flags |
|---|---|---|
| 31-12-1999 | **Módem de 56k** (conectar) + **arrastrar UN archivo al disquete** antes de que el reloj salte (12 s) | `millenniumChoice` |
| 2005 | **Lupa** sobre el contrato para encontrar la cláusula 7 · **deslizar para contestar** la llamada de mamá (o dejarla sonar) → carrera / familia / negociar (solo con las dos cosas) | `contract`, `called`, `family`, `career`, `balance` |
| 2090 | 3 momentos: el viajero (**giro: la voz del teléfono eras tú**), la carta de Alba, **ordenar los recuerdos** 1989 → 1995 → 2005 para sincronizar la grieta | `origin`, `letter`, `calibrated` |
| 2090 · final | 6 destinos (unir las líneas solo si descubriste las 3 cosas) | `resolveFuture(...)` → el juego enseña 2025 y el final |

# Final «Nochebuena de 2025»
Tras elegir el destino en 2090, el capítulo aplica las reglas del juego (`resolveFuture`) sin su película, vuelve a la misma noche del principio y enseña **el álbum antes/después** (Clara, Dani, Alba, familia se restauran o se borran una a una). Si Alba existe, suena su voz `v17home`. Después se abre la pantalla final del juego (2065) con compartir, tarjeta, carta a tu infancia y rebobinar.

# Mejoras para enganchar, compartir y monetizar (23-12-2026, noche)
- **Final rápido del capítulo 1** (~12 min): tarjeta «Fin del capítulo 1» con fotos, frase y compartir; «Seguir viviendo» o «Guardar y salir».
- **Sustos**: niña sin cara en la ventana de la mansión (1989), voz de Alba **al revés** en la tele del videoclub (1995), alguien respira detrás de ti en el archivo (2090).
- **Sonido ambiente por escena** (procedural): lluvia, salón, gente en la calle/plaza/Expo, zumbido de tele de tubo, siseo de cinta, dron de 2090.
- **«¿Y si…?»** tras el álbum final: enseña qué habría cambiado con otra decisión y ofrece «Volver a intentarlo» (abre el rebobinado del juego).
- **Destinos descubiertos** (x/8) bajo el álbum final.
- **💡 Pista** en cada puzle: con CrazyGames/Poki pide un anuncio recompensado voluntario (`runAd('reward')`); sin plataforma, la pista es gratis.
- **Anuncios solo entre capítulos** (`runAd('midgame')` al pasar del capítulo 1 al 2 y del 2 al 3), nunca en mitad de una escena.
