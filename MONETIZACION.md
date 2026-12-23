# ECOS — publicidad (v16)

## Las oportunidades de anuncio implementadas
- Tras decidir en Nochevieja 1989, antes de la Expo.
- Tras tomar la decisión del tren de 1995, antes del año 2000.
- Tras la etapa de 2005, antes de 2090.
- Tras decidir el final de 2090, antes de regresar a 2025.
- Al reintentar tras una fractura temporal.
- Recompensas voluntarias: recuperar una acción (una vez en cada etapa por recorrido) o recibir una pista adicional del viajero.

Se solicita la publicidad al proveedor; el proveedor decide disponibilidad y frecuencia. No se simulan anuncios, no se conceden recompensas si un anuncio falla o no se completa. La historia nunca requiere que exista un anuncio. Se silencia música y se bloquea la interacción durante la pausa.

## CrazyGames y Poki
El juego carga su SDK correspondiente en el dominio de cada plataforma. Para un entorno de distribución no cubierto por detección, el integrador puede definir `window.ECOS_PLATFORM = 'crazygames'` o `'poki'` antes del script principal. No activar los SDK de portales en la web pública de GitHub. Presentar el juego y solicitar aceptación; comprobar los SDK reales dentro del entorno de pruebas de cada plataforma.

## Web propia: Google H5 Games Ads
La integración de Google Ad Placement API está preparada, pero desactivada por defecto. Se necesita aprobación de Google para juegos H5, un sitio/cuenta aptos y configuración de consentimiento conforme a las condiciones de la plataforma, incluidos los usuarios europeos.
Configurar `ads-config.js` con el identificador público asignado `ca-pub-...` y habilitar `googleConsentReady` solo cuando el sistema de consentimiento esté realmente implementado y operativo. No se admiten claves privadas ni se deben subir secretos.
No hay ingresos reales hasta que una red publicitaria apruebe el sitio o juego y sirva publicidad.

Documentación: https://docs.crazygames.com/sdk/video-ads/ ; https://developers.poki.com/guide/sdk-overview ; https://developers.google.com/ad-placement/docs/html5-game-structure .
