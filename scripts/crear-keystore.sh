#!/usr/bin/env bash
# Crea tu clave de firma (SOLO UNA VEZ). Guarda el .jks y las contraseñas en un lugar seguro y con copia de seguridad.
set -e
cd "$(dirname "$0")/.."
read -r -p "Contraseña de la clave (mín. 6 caracteres): " -s PASS; echo
keytool -genkeypair -v -storetype PKCS12 -keystore ritmo-upload.jks -alias ritmo-upload \
  -keyalg RSA -keysize 2048 -validity 10000 -storepass "$PASS" -keypass "$PASS" \
  -dname "CN=Ritmo, O=Ritmo, C=ES"
cat > keystore.properties <<EOF
storeFile=../ritmo-upload.jks
storePassword=$PASS
keyAlias=ritmo-upload
keyPassword=$PASS
EOF
echo "Listo: ritmo-upload.jks y keystore.properties (no los subas a Internet ni los pierdas)."
