# Compilar Ritmo gratis con GitHub (sin instalar nada)

1. Crea una cuenta en https://github.com (gratis).
2. Arriba a la derecha: **+ → New repository**. Nombre: `ritmo`. Márcalo **Private**. Pulsa **Create repository**.
3. Pulsa **uploading an existing file**. Descomprime `ritmo-app.zip` y arrastra TODO el contenido de la carpeta `ritmo-app` (incluida la carpeta oculta `.github`; si no la ves, activa "mostrar archivos ocultos"). Pulsa **Commit changes**.
   - Si no te deja subir `.github`: en el repo pulsa **Add file → Create new file**, escribe `.github/workflows/android.yml` como nombre y pega el contenido del archivo.
4. Pestaña **Actions → Compilar Android → Run workflow**. Tarda unos 15 minutos.
5. Al terminar, entra en la ejecución y abajo, en **Artifacts**, descarga:
   - **Ritmo-APK**: instálalo en tu móvil para probar.
   - **Ritmo-AAB-para-Google-Play**: es el que subes a Play Console.
   - **CLAVE-DE-FIRMA-GUARDALA**: contiene tu clave y su contraseña. **Guárdala en 2 sitios**; la necesitarás para todas las actualizaciones.
6. Para que las siguientes compilaciones usen la MISMA clave: en el repo, **Settings → Secrets and variables → Actions → New secret**: `KEYSTORE_PASSWORD` (el texto de CONTRASENA.txt) y `KEYSTORE_BASE64` (el archivo `.jks` convertido a base64; en Mac/Linux: `base64 -i ritmo-upload.jks`).

## Web con GPS y mapa real (para probar desde el navegador del móvil)
El navegador integrado de Claude bloquea el GPS, así que la web con ubicación real se publica con GitHub Pages:
1. En tu repositorio: **Settings → Pages → Source: GitHub Actions**.
2. Pestaña **Actions → Publicar web (GitHub Pages) → Run workflow**.
3. Al terminar (unos 5 minutos) tu web estará en `https://TU-USUARIO.github.io/ritmo/`. Ábrela en el móvil, acepta el permiso de ubicación y graba una carrera: verás el mapa real y tu recorrido.
(El repositorio puede ser privado solo con planes de pago de GitHub; para Pages gratis con repositorio privado no funciona: hazlo público o usa un repositorio público aparte para la web.)
