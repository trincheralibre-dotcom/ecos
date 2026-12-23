# Auditoría de ECOS (v21) — visión de diseño de escape rooms y videojuegos

*Claude, 23-12-2026. Basada en jugar la ruta completa en móvil (390×844), 101 pantallas.*

## Lo que ya es muy bueno (no tocar)
- **Arte**: escenas pintadas de gran calidad y coherentes por década (1975 disco, 1989 barrio, 1995 Valencia, 2090 museo).
- **Voces reales** grabadas y bien elegidas.
- **Gancho emocional**: «Tu hija desaparece de las fotos». Es potente y fácil de contar.
- **Nostalgia real**: desayuno con mamá, campanadas de 1989, módem del 2000, discotecas.
- **Calidad técnica**: tests en 4 resoluciones, guardado, inglés, SDK de anuncios sin anuncios falsos.

## Los 6 problemas que impiden que sea «el mejor»

1. **No es un juego, es un menú.** Casi toda la interacción es pulsar botones de lista («Desayunar con mamá · 1 acción»). No hay que observar, deducir ni combinar nada. Un escape room es *mirar → sospechar → probar → ¡ajá!*. Hoy el «¡ajá!» no existe.
2. **La interfaz parece una app de gestión.** Pestañas «Explorar», panel «Tu futuro 2025», contador de acciones, álbum, línea de tiempo, avisos… En el móvil la imagen queda arriba pequeña y el texto ocupa media pantalla. Se lee, no se *vive*.
3. **Demasiadas historias a la vez.** 9 capítulos (1975→2090), Alba, Clara, Dani, mamá, abuela, Leo, el otro viajero, el museo, 8 destinos especiales + 16 combinaciones. El jugador no sabe qué le importa. La emoción se diluye.
4. **El viaje en el tiempo no se usa como mecánica.** El reloj es «+5 / −5» y un botón «Viajar». Lo original del tema —*cambio algo en el pasado y veo el efecto en el presente al instante*— apenas aparece.
5. **Ritmo**: muchas «escenas» que se saltan y bloques de texto. Pocas sorpresas cada pocos minutos.
6. **Falta tensión**: la amenaza (Alba borrándose) casi no se ve ni se oye mientras juegas.

## La idea que lo hace original: «El álbum que olvida»

**El álbum de fotos es el corazón del juego.** Cada capítulo empieza dentro de una foto. Las personas que se están borrando del tiempo **se desvanecen literalmente en las fotos** (cara borrosa, silueta vacía). Tu misión en cada época: hacer algo en el pasado para que **la foto de 2025 cambie delante de tus ojos** (pantalla partida antes/después, con un sonido de cámara).

Cada puzle es **causa → efecto entre épocas**:
| Época | Qué haces (gesto real en la pantalla) | Qué cambia en otra época |
|---|---|---|
| 2025 | Linterna en la casa a oscuras → encuentras el reloj y la foto | — |
| 2025 | Rascas el polvo de la foto → aparece Clara y su pulsera | La pulsera es la llave del final |
| 1989 | Marcas un número en el **teléfono de rueda** que solo conoces por una pista de 2025 | La llamada llega a tu yo adulto |
| 1989 | Grabas con Clara una **cinta**: la rebobinas con el lápiz para oír el mensaje oculto de Alba (al revés) | En 2025 la cinta reproduce la voz de Clara |
| 1975 | Sintonizas la **radio** en la frecuencia correcta (pista: el vinilo) | La canción vuelve en 1995 en la discoteca |
| 1975 | Escondes la carta en el **árbol** del jardín | En 2025 el árbol ha crecido y la carta está dentro |
| 1995 | Mezclas en la **mesa del DJ** al ritmo (techno/dance) para que Dani te vea | Dani aparece en la foto de 2025 |
| 2025 | **Final**: giras el reloj con el dedo y eliges qué foto salvar | La foto final es tu tarjeta para compartir |

## Recorte (temporada 1, ~25 minutos)
**5 capítulos**: 2025 (la casa) → 1989 (verano de Clara) → 1975 (la abuela y la disco) → 1995 (Valencia) → 2025 (final).
Personajes: **Alba** (motivo), **Clara** (compañera que te acompaña siempre, con humor y miedo), **mamá** (corazón), **abuela** (la llave), **Dani** (opcional).
2000, 2005, 2065 y 2090 pasan a **temporada 2** (ya tienen arte y voces: no se pierde nada).
**4 finales** claros en vez de 24.

## Interfaz
- **Pantalla completa**: la escena ocupa todo; se toca la escena, no listas.
- Arriba solo el **año grande**. Abajo una línea con lo que dice el personaje.
- Inventario de 3–4 objetos como iconos (reloj, pulsera, cinta, carta).
- El «álbum» se abre con un gesto y enseña qué personas se están borrando: es el contador de tensión.
- Pistas progresivas: a los 40 s brillo suave, a los 90 s anillo; **pista con anuncio recompensado** opcional (monetización natural).

## Momentos para que se viralice
- **Primer minuto**: casa a oscuras, teléfono que suena con tu propia voz desde 1989, y Alba borrándose de la foto mientras la miras.
- **Un susto psicológico por capítulo** (la silueta vacía de la foto que gira la cabeza; la voz de Alba al revés en la cinta).
- **Tarjeta final antes/después** de tu foto familiar para compartir + «¿Tú a quién salvarías?».
- **Modo streamer**: subtítulos grandes y votación del chat en las decisiones.

## Plan de trabajo propuesto
1. **Claude**: rehacer el capítulo 1 (2025 + 1989) dentro de `index.html` con la interfaz de pantalla completa y los puzles de linterna, foto, teléfono de rueda y cinta. ChatGPT no toca `index.html` mientras tanto.
2. **ChatGPT**: preparar en archivos nuevos el arte de «foto que se borra» (versiones de cada foto con la persona desvanecida) y las voces nuevas de Clara.
3. Probar con Lorena en el móvil. Si engancha, seguir capítulo a capítulo.
