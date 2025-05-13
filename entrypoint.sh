#!/bin/sh

cat <<EOF > /usr/share/nginx/html/config.json
{
  "API_BASE_URL": "${API_BASE_URL}",
  "HLS_BASE_URL": "${HLS_BASE_URL}",
  "CDN_BASE_URL": "${CDN_BASE_URL}",
  "PROCESSED_HLS_BASE_URL": "${PROCESSED_HLS_BASE_URL}",
  "HLS_BASE_LIVE": "${HLS_BASE_LIVE}",
}
EOF

# then start nginx
nginx -g 'daemon off;'