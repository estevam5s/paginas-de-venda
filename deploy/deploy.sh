#!/bin/bash
# Publica as cinco páginas: monta no Mac (linux/amd64), envia por SSH e recria o contêiner.
# Uso: deploy/deploy.sh, de uma cópia fora do HD exFAT.
# Volta: na VPS, docker tag paginas:anterior paginas:1 e recriar. Para tirar tudo do ar, apagar zz-paginas.yaml.
set -euo pipefail
cd "$(dirname "$0")/.."
HOST=${VPS_HOST:-root@77.216.203.35}; KEY=${VPS_KEY:-$HOME/.ssh/nexodesk-vps}; SSH="ssh -i $KEY -o BatchMode=yes"
npx next build
docker buildx build --pull=false --platform linux/amd64 -t paginas:1 --load .
docker save paginas:1 | gzip | $SSH "$HOST" "docker tag paginas:1 paginas:anterior 2>/dev/null || true; gunzip | docker load"
$SSH "$HOST" "set -e
  docker rm -f paginas >/dev/null 2>&1 || true
  docker run -d --name paginas --restart unless-stopped --network easypanel --memory 32m --cpus 0.3 --read-only --tmpfs /var/cache/nginx --tmpfs /run --cap-drop ALL --cap-add SETUID --cap-add SETGID --cap-add CHOWN --security-opt no-new-privileges paginas:1 >/dev/null
  sleep 2; docker exec paginas wget -qO- http://127.0.0.1:8080/saude; echo"
scp -q -i "$KEY" -o BatchMode=yes deploy/zz-paginas.yaml "$HOST:/etc/easypanel/traefik/config/zz-paginas.yaml"
