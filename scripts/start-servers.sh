#!/usr/bin/env bash

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_ROOT" || exit 1

cleanup() {
    echo ""
    echo "Deteniendo servidores..."
    if [ -n "$PHP_PID" ]; then
        kill "$PHP_PID" 2>/dev/null
    fi
    if [ -n "$EXPRESS_PID" ]; then
        kill "$EXPRESS_PID" 2>/dev/null
    fi
    fuser -k 8000/tcp 2>/dev/null
    fuser -k 3000/tcp 2>/dev/null
    exit 0
}

trap cleanup SIGINT SIGTERM EXIT

fuser -k 8000/tcp 2>/dev/null
fuser -k 3000/tcp 2>/dev/null

echo "Iniciando backend PHP en http://localhost:8000..."
php -S localhost:8000 > /dev/null 2>&1 &
PHP_PID=$!

sleep 1
if ! kill -0 "$PHP_PID" 2>/dev/null; then
    echo "Error al iniciar el servidor PHP."
    exit 1
fi

echo "Iniciando servidor Express en http://localhost:3000..."
node server.js &
EXPRESS_PID=$!

sleep 1
if ! kill -0 "$EXPRESS_PID" 2>/dev/null; then
    echo "Error al iniciar el servidor Express."
    exit 1
fi

echo "Servidores activos. Pulsa Ctrl+C para detenerlos."
wait
