# Ritmo → Google Play: guía paso a paso

Ritmo está hecha con **Expo / React Native** (no es una web), así que **no hace falta Capacitor**: Expo genera directamente la app Android nativa.

## Estado de la preparación
| Punto | Estado |
|---|---|
| Nombre / package | Ritmo / `com.ritmo.app` (cámbialo en `app.json` ANTES de la primera subida: después no se puede cambiar) |
| Icono, icono adaptable, monocromo, splash | Hecho (`assets/`). Icono de 512 px para la ficha: `assets/play-store-icon-512.png` |
| Permisos | Ubicación (solo en uso), cámara, internet. Bloqueados: micrófono, almacenamiento, superposición |
| Target SDK | 36 (cumple el requisito de Google Play vigente; revísalo cada año) |
| Versionado | `version` 1.0.0 y `versionCode` 1 (EAS lo sube solo en producción) |
| Firma | Script `scripts/crear-keystore.sh` o claves gestionadas por EAS |
| AAB / APK | Configurado (`eas.json`, `scripts/build-local.sh`). **No se pudo compilar en el entorno donde preparé el proyecto** (sin acceso al SDK de Android), compílalo con el paso 2 |

## Mejoras de la versión "lista para Play Store"
- **Privacidad y datos** (Ajustes): política, términos, exportar datos y **borrar cuenta y datos** desde la app (requisito de Google).
- **Plus sin pagos falsos:** `src/config.ts` tiene `BILLING_ENABLED = false`. Con eso Plus es gratis en el lanzamiento y no se muestran precios ni "prueba de 7 días". Cuando integres Google Play Billing, pon `true`.
- **Actividades subidas:** respetan el esfuerzo elegido y no muestran datos inventados (desnivel, pulso, cadencia, parciales).
- **Material para la ficha:** `play/capturas/` (7 capturas de móvil) y `play/grafico-funciones-1024x500.png`.
- **Antes de subir, edita `src/config.ts`:** URL pública de tu política de privacidad y tu correo de soporte.

## ⚠️ Antes de publicar: lo que Google Play te va a exigir
1. **Pagos de Plus.** Con `BILLING_ENABLED=false` ya no hay cobro simulado (Plus es gratis). Si quieres cobrar de verdad necesitas Play Billing. Antes era una simulación. Si la publicas así, la app engaña al usuario y Google la rechazará. Opciones: (a) integrar Google Play Billing (por ejemplo con RevenueCat o `react-native-iap`) y crear la suscripción en Play Console, o (b) publicar la primera versión sin el paywall (Plus gratis o oculto).
2. **Cuentas.** El registro/login es local (no hay servidor). Si pides crear cuenta, Google exige poder **borrarla desde la app y desde una web**. Con servidor real habría que añadirlo; sin servidor, lo más simple es declarar que los datos están solo en el dispositivo.
3. **Política de privacidad pública (URL).** Obligatoria porque usas ubicación y fotos. Plantilla en `play/politica-privacidad.md`: publícala en una web (GitHub Pages, Notion público…) y pon el enlace en Play Console.

Funciones que siguen siendo simuladas: Spotify/Apple Music, comandos de voz, feed social y ranking (datos de ejemplo), mapas (dibujo, no teselas reales).

## Paso 1 – Cuentas necesarias
- Cuenta de **Google Play Console** (pago único de 25 $): https://play.google.com/console
- Cuenta gratuita de **Expo**: https://expo.dev (para compilar en la nube sin instalar Android Studio)
- Node.js 20+ en tu ordenador.

## Paso 2 – Generar el AAB y el APK (recomendado: EAS Build, en la nube)
```bash
cd ritmo-app
npm install
npm install -g eas-cli
eas login
eas build:configure        # solo la primera vez
eas build --platform android --profile preview      # genera un APK para probar en tu móvil
eas build --platform android --profile production   # genera el AAB para Google Play
```
- En la primera compilación de producción, EAS pregunta si quiere **generar una clave de firma (keystore)**: responde que sí. EAS la guarda por ti. Descárgala una vez con `eas credentials` y guarda una copia.
- Al terminar te da un enlace de descarga. El **APK** (preview) lo abres en el móvil para instalarlo (permite "instalar apps desconocidas"). El **AAB** (production) es el que subes a Google Play.

### Alternativa: compilar en tu ordenador
Necesitas JDK 17 y Android Studio (SDK). Una sola vez: `scripts/crear-keystore.sh`. Después:
```bash
scripts/build-local.sh aab    # android/app/build/outputs/bundle/release/app-release.aab
scripts/build-local.sh apk    # android/app/build/outputs/apk/release/app-release.apk
```
**Guarda `ritmo-upload.jks` y sus contraseñas en dos sitios seguros.** Si las pierdes tendrás que pedir a Google un restablecimiento de la clave de subida.

## Paso 3 – Crear la app en Play Console
1. Play Console → **Crear aplicación**: nombre "Ritmo", idioma español, tipo *App*, gratuita/de pago, acepta las declaraciones.
2. **Panel → Configurar tu aplicación**, completa:
   - **Política de privacidad** (URL del paso anterior).
   - **Acceso a la aplicación** (si hay login: indica credenciales de prueba para los revisores).
   - **Anuncios**: No (si no hay).
   - **Clasificación de contenido** (cuestionario; saldrá apta para todos los públicos).
   - **Público objetivo**: 18+ o 13+ (no la dirijas a menores de 13).
   - **Seguridad de los datos**: ubicación precisa (se usa para registrar carreras y el tiempo; no se comparte, se procesa en el dispositivo), fotos (elegidas por el usuario, se quedan en el dispositivo). Open-Meteo recibe las coordenadas para dar el tiempo: decláralo.
   - **Funciones de salud**/**app de ubicación**: declara que la ubicación es *solo en primer plano*.
3. **Ficha de Play Store** (textos sugeridos en `play/ficha-play-store.md`): icono 512×512, **gráfico de funciones 1024×500** y **mínimo 2 capturas de pantalla** de móvil (hazlas desde la app instalada).

## Paso 4 – Subir el AAB
1. **Pruebas → Prueba interna → Crear versión** (así pruebas con tu equipo sin esperar revisión larga).
2. Acepta **Play App Signing** (recomendado: Google guarda la clave final; tú solo usas la clave de subida).
3. Sube `app-release.aab`, escribe las notas de la versión y pulsa **Guardar → Revisar → Iniciar lanzamiento**.
4. Añade tu correo como probador, abre el enlace de prueba desde tu móvil e instala.

Opcional con EAS: `eas submit --platform android --profile production` sube el AAB por ti (necesita una clave JSON de cuenta de servicio de Google Cloud; la primera subida debe hacerse a mano).

## Paso 5 – Publicar en producción
- **Cuentas personales nuevas:** Google exige **prueba cerrada con al menos 12 testers durante 14 días seguidos** antes de poder pasar a producción. Crea una prueba cerrada, invita a 12+ personas (correos Google) y espera 14 días.
- Después: **Producción → Crear versión → Seleccionar países → subir/promover el AAB → Enviar a revisión**. La primera revisión tarda de unas horas a varios días.

## Futuras actualizaciones
1. Cambia el código.
2. Sube `version` en `app.json` (p. ej. 1.0.1). El `versionCode` lo incrementa EAS (o súbelo a mano en el build local).
3. `eas build --platform android --profile production` y sube el nuevo AAB a una nueva versión en Play Console.
4. **Usa siempre la misma clave de firma/subida.**

## Estructura del proyecto
- `App.tsx`, `src/` → toda la app (pantallas, tema, datos).
- `app.json` → nombre, package, iconos, permisos. `eas.json` → perfiles de compilación.
- `plugins/withReleaseSigning.js` → firma del build local. `scripts/` → keystore y compilación local.
- La carpeta `android/` se genera sola (`npx expo prebuild`); no hace falta guardarla.
- Haz copia del proyecto en Git (el `.gitignore` ya excluye claves y carpetas pesadas).
