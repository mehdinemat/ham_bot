#!/bin/sh

cat <<EOF > /usr/share/nginx/html/config.json
{
  "API_URL": "${API_URL}",
  "OTHER_ENV_VAR": "${OTHER_ENV_VAR}"
}
EOF

# then start nginx
nginx -g 'daemon off;'