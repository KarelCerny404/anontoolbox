#!/bin/bash

set -e

echo "=========================================="
echo "   Anontoolbox - Interactive Deployment   "
echo "=========================================="
echo ""

if [ "$EUID" -ne 0 ]; then
    echo "Not logged in as root. If you don't have rights for docker, run this script with root privileges"
    echo ""
    read -p "Continue as user? (y/N) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

echo "Docker not found. Installing Docker..."
sudo apt-get update
sudo apt-get install -y ca-certificates curl

sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/debian/gpg \
  -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc

echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/debian trixie stable" |
  sudo tee /etc/apt/sources.list.d/docker.list >/dev/null

sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli docker-compose-plugin
docker compose version

echo "Docker installed successfully"

echo ""
echo "--- Deployment configuration ---"

read -p "Enter nginx webserver port [default: 81]: " APP_PORT
APP_PORT=${APP_PORT:-81}

read -p "Enter domain or server IP (ex. dino.icu) [default: localhost]: " DOMAIN_NAME
DOMAIN_NAME=${DOMAIN_NAME:-localhost}

echo ""
echo "Saving configuration to .env file"
cat <<EOF > .env
APP_PORT=$APP_PORT
DOMAIN_NAME=$DOMAIN_NAME
EOF

echo "Configuration saved"
echo ""

echo "Starting build and containers via Docker Compose..."
export APP_PORT
docker compose up -d --build

echo ""
echo "========================================"
echo "   Application successfully deployed!   "
echo "   Web running on port: http://localhost:$APP_PORT (or http://$DOMAIN_NAME:$APP_PORT)"
echo "========================================"