#!/usr/bin/env bash
# Builds everything that goes on Firebase Hosting into ./public:
#   /       the public website (site/)
#   /app/   the customer and owner portal: the USTARA app built for the web
#
# Usage: APP_DIR=../ustara-app scripts/build.sh
# Firebase values come from the environment (the deploy workflow passes the
# repository secrets). With none, the site and portal run on sample data.
set -euo pipefail
cd "$(dirname "$0")/.."
APP_DIR="${APP_DIR:-../ustara-app}"
PROJECT="${FIREBASE_PROJECT_ID:-}"
SITE_URL="${SITE_URL:-${PROJECT:+https://$PROJECT.web.app}}"

rm -rf public
mkdir -p public
cp -R site/. public/

# Website settings: only public values (the web API key is not a secret; the
# Firestore rules decide what can be read).
cat > public/site-config.js <<JS
window.USTARA_SITE = { projectId: "${PROJECT}", apiKey: "${FIREBASE_API_KEY:-}", appUrl: "/app/" };
JS

if [ -n "$SITE_URL" ]; then
  cat > public/sitemap.xml <<XML
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_URL}/</loc><changefreq>weekly</changefreq></url>
</urlset>
XML
  echo "Sitemap: ${SITE_URL}/sitemap.xml" >> public/robots.txt
  sed -i "s#<link rel=\"canonical\" href=\"/\">#<link rel=\"canonical\" href=\"${SITE_URL}/\">#; s#content=\"img/og.png\"#content=\"${SITE_URL}/img/og.png\"#" public/index.html
fi

if [ "${SKIP_APP:-}" = "1" ]; then
  echo "Skipping the web portal build (SKIP_APP=1)"
  exit 0
fi

(
  cd "$APP_DIR"
  flutter pub get
  flutter build web --release --base-href /app/ --no-web-resources-cdn \
    --dart-define=USTARA_WEB_PORTAL=true \
    --dart-define=FIREBASE_API_KEY="${FIREBASE_API_KEY:-}" \
    --dart-define=FIREBASE_PROJECT_ID="${PROJECT}" \
    --dart-define=FIREBASE_SENDER_ID="${FIREBASE_SENDER_ID:-}" \
    --dart-define=FIREBASE_STORAGE_BUCKET="${FIREBASE_STORAGE_BUCKET:-}" \
    --dart-define=FIREBASE_WEB_APP_ID="${FIREBASE_WEB_APP_ID:-}" \
    --dart-define=FIREBASE_AUTH_DOMAIN="${FIREBASE_AUTH_DOMAIN:-}" \
    --dart-define=API_URL="${API_URL:-https://ustara-barber-api.netlify.app}"
)
cp -R "$APP_DIR/build/web" public/app
echo "Built public/ (website + /app/ portal)"
