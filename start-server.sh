#!/bin/bash

# ========================================
# Script de Démarrage - StreamFlix
# ========================================
# 
# Ce script lance le serveur de développement
# pour la plateforme StreamFlix
#
# Usage: ./start-server.sh [port]
# Exemple: ./start-server.sh 8000
#
# ========================================

# Couleurs pour l'affichage
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Port par défaut
PORT=${1:-8000}

echo -e "${BLUE}🚀 Démarrage de StreamFlix...${NC}"
echo -e "${YELLOW}📁 Répertoire: $(pwd)${NC}"
echo -e "${YELLOW}🌐 Port: $PORT${NC}"
echo ""

# Vérifier si Python est installé
if ! command -v python3 &> /dev/null; then
    echo -e "${RED}❌ Python3 n'est pas installé${NC}"
    exit 1
fi

# Vérifier si le port est disponible
if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null ; then
    echo -e "${YELLOW}⚠️  Le port $PORT est déjà utilisé${NC}"
    echo -e "${YELLOW}🔄 Tentative de démarrage sur le port $((PORT+1))...${NC}"
    PORT=$((PORT+1))
fi

echo -e "${GREEN}✅ Serveur démarré sur http://localhost:$PORT${NC}"
echo -e "${GREEN}📖 Documentation: http://localhost:$PORT/README.md${NC}"
echo -e "${GREEN}🧪 Test: http://localhost:$PORT/test-structure.html${NC}"
echo ""
echo -e "${BLUE}🎬 StreamFlix est prêt !${NC}"
echo -e "${YELLOW}Appuyez sur Ctrl+C pour arrêter le serveur${NC}"
echo ""

# Démarrer le serveur
python3 -m http.server $PORT
