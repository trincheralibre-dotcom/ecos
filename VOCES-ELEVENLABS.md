# ECOS · Voces cinematográficas de ElevenLabs

Los guiones originales están en [vo/timeline/scripts.json](vo/timeline/scripts.json), con 19 clips, 7 voces y subtítulos en inglés. No se usa la voz sintetizada del navegador. La música baja automáticamente cuando se reproduce un diálogo grabado. Las pistas se guardan como MP3 estáticos, de forma que cada partida no consume créditos de IA.

## Prueba de voz (solo mamá)
1. En ElevenLabs, elige una voz de **español de España** que suene natural y guarda su **Voice ID**. El texto exacto está en el clip `morning`. Elige una voz disponible para uso comercial, no una imitación sin permisos.
2. En la sección [API Keys de ElevenLabs](https://elevenlabs.io/app/settings/api-keys), crea una clave con nombre ECOS. Restringe a Text to Speech y fija un límite de créditos. No la compartas por el chat, no la pongas en archivos de GitHub ni en el HTML.
3. En [GitHub → Settings → Secrets and variables → Actions](https://github.com/trincheralibre-dotcom/ecos/settings/secrets/actions), crea un **New repository secret**, nombre `ELEVENLABS_API_KEY`; valor: tu clave de ElevenLabs.
4. Si el workflow está instalado: en [Actions](https://github.com/trincheralibre-dotcom/ecos/actions), abre **ECOS · Voces ElevenLabs** y pulsa **Run workflow**. Deja `scope=sample`, escribe el Voice ID de mamá y marca la autorización de créditos y licencia comercial únicamente si tienes un plan apto y quieres generar/publish el MP3. Sin marcarla solo se muestra el guion y el número de caracteres.
5. Tras completar la ejecución, avísame para verificar y publicar la nueva versión de Pages. GitHub no activa automáticamente Pages por un commit hecho con GITHUB_TOKEN.

## Reparto final
Cuando apruebes la primera grabación, selecciona las siete voces. Crea una **Repository variable** (no un secreto; solo son IDs de voces) llamada `ECOS_VOICE_MAP` en la pestaña Variables de Actions. Ejemplo: sustituye cada valor por el ID real de tu voz seleccionada.

```json
{
  "madre":"ID_REAL_MADRE",
  "clara":"ID_REAL_CLARA",
  "abuela":"ID_REAL_ABUELA",
  "yo_adulto":"ID_REAL_YO_ADULTO",
  "clara_adulta":"ID_REAL_CLARA_ADULTA",
  "dani":"ID_REAL_DANI",
  "alba":"ID_REAL_ALBA"
}
```

Después ejecuta el workflow con `scope=all` y `voice_id` vacío. Solo se generan las grabaciones que faltan. El generador muestra los caracteres previstos y se detiene si supera el límite configurado. No reintenta automáticamente ante errores de API.

## Alternativa local
Si no aparece el workflow, descarga/clona el repositorio y ejecuta desde su raíz, con Python 3:
```bash
python3 scripts/generate_timeline_voices.py --scope sample
```
Esto solo muestra el guion. Para generar, configura la clave en una variable de entorno local (sin escribirla en el comando ni guardarla en un archivo del repositorio), y usa `--generate --scope sample --voice-id TU_ID`. El resultado queda en `vo/timeline/es/morning.mp3` y actualiza `vo/timeline/manifest.json`. Comparte únicamente los MP3 y el manifiesto o sube esos archivos a GitHub, nunca la clave. Para el reparto completo configura también `ECOS_VOICE_MAP` como JSON local.

ElevenLabs requiere un plan con licencia comercial para monetizar las grabaciones; comprueba el plan y derechos de cada voz antes de publicarlas. La prueba, 79 caracteres, debe ser la primera grabación aprobada. El guion completo contiene 2118 caracteres; el consumo efectivo depende del modelo y plan elegidos.

Documentación: https://elevenlabs.io/docs/api-reference/text-to-speech/convert
