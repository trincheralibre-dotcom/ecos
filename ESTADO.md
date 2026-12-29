# ECOS · Estado real (29-12-2026)

## Terminado y probado (partida completa automática, ES)
- Una sola historia (Alba se borra de las fotos) de 2025 → 1989 → 1975 → 1992 → 1995 → 2000-2005 → 2090 → 2025.
- Apertura con vídeo real de Google Flow (vid/casa2025.mp4).
- Voces ElevenLabs con subtítulos; reproductor único desbloqueado al primer toque (iPhone).
- Ajustes ⚙️: volumen de música, voces y efectos por separado; modo «sin destellos ni sacudidas» (se activa solo con «reducir movimiento»).
- 12 finales calculados con las decisiones reales (`ENDS`, `endKey()` en chapter1.js) y árbol de destinos persistente (`ecos-finales`).
- Efecto mariposa en 2025: hasta 4 decisiones (1989, 1992, 2005) con su consecuencia; las dos vidas se alternan en el salón.
- Logros (13), final secreto, tarjeta para compartir sin revelar giros.
- Estadísticas anónimas solo en el dispositivo (`ecos-stats`, `window.ECOS_STATS()`); si se define `window.ECOS_ANALYTICS_URL` se envía un evento agregado sin datos personales.
- Anuncios solo en pausas o voluntarios (pistas); gameplayStart/Stop de CrazyGames/Poki vía `sdkStart()`.
- Tráiler vertical de 30 s: promo/ECOS_trailer_30s.mp4.

## Necesita recursos
- Más vídeos de Flow (foto que se borra, discoteca del 95 congelándose, el viajero de 2090): limitado por créditos de Google Flow.
- Canciones comerciales: requieren licencia; se usa música original de estilo de época.
- Modo streamer con votaciones: necesita servidor.
- Servidor de estadísticas agregadas (opcional).
