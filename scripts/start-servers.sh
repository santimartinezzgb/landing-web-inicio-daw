#!/usr/bin/env bash

# Colores para la salida
GREEN='\033[0;32m'
CYAN='\033[0;36m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Directorio base del proyecto
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_ROOT" || exit 1

echo -e "${CYAN}====================================================${NC}"
echo -e "${CYAN}   🚀 Iniciando Entorno: Express + PHP (MongoDB)   ${NC}"
echo -e "${CYAN}====================================================${NC}"

# Función de limpieza al detener el script (Ctrl+C)
cleanup() {
    echo -e "\n${YELLOW}🛑 Deteniendo servidores...${NC}"
    if [ -n "$PHP_PID" ]; then
        kill "$PHP_PID" 2>/dev/null
    fi
    if [ -n "$EXPRESS_PID" ]; then
        kill "$EXPRESS_PID" 2>/dev/null
    fi
    # Matar cualquier proceso residual en los puertos 8000 y 3000 si existiera
    fuser -k 8000/tcp 2>/dev/null
    fuser -k 3000/tcp 2>/dev/null
    echo -e "${GREEN}✓ Servidores detenidos correctamente.${NC}"
    exit 0
}

trap cleanup SIGINT SIGTERM EXIT

# 1. Liberar puertos si están ocupados previamente
fuser -k 8000/tcp 2>/dev/null
fuser -k 3000/tcp 2>/dev/null

# 2. Iniciar servidor PHP (Backend con conexión a MongoDB Atlas)
echo -e "\n${YELLOW}[1/2] Iniciando Servidor PHP Backend (Puerto 8000)...${NC}"
php -S localhost:8000 > /dev/null 2>&1 &
PHP_PID=$!

sleep 1

if kill -0 "$PHP_PID" 2>/dev/null; then
    echo -e "${GREEN}✓ Backend PHP activo en: ${NC}http://localhost:8000"
else
    echo -e "${RED}✗ Error al iniciar el servidor PHP.${NC}"
    exit 1
fi

# 3. Iniciar servidor Express (Frontend + Proxy)
echo -e "\n${YELLOW}[2/2] Iniciando Servidor Express Frontend (Puerto 3000)...${NC}"
node server.js &
EXPRESS_PID=$!

sleep 1

if kill -0 "$EXPRESS_PID" 2>/dev/null; then
    echo -e "${GREEN}✓ Frontend Express activo en: ${NC}http://localhost:3000"
else
    echo -e "${RED}✗ Error al iniciar el servidor Express.${NC}"
    exit 1
fi

echo -e "\n${CYAN}----------------------------------------------------${NC}"
echo -e "${GREEN}✅ ¡Todo listo y conectado!${NC}"
echo -e "   🌐 Aplicación web:  ${CYAN}http://localhost:3000${NC}"
echo -e "   🍃 Base de Datos:   ${CYAN}MongoDB Atlas (Cloud Cluster0)${NC}"
echo -e "   ⚙️  Backend PHP:     ${CYAN}http://localhost:8000/enviar.php${NC}"
echo -e "${CYAN}----------------------------------------------------${NC}"
echo -e "${YELLOW}Presiona [CTRL + C] para detener ambos servidores.${NC}\n"

# Esperar a que los procesos terminen
wait
