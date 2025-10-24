#!/bin/bash

# Script para iniciar a API no Docker

echo "🐳 API GTFS-realtime - Docker"
echo "========================================"
echo ""

# Verifica se o Docker está rodando
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker não está rodando!"
    echo ""
    echo "Por favor, inicie o Docker Desktop e tente novamente."
    echo ""
    echo "Ou inicie manualmente:"
    echo "  macOS: open -a Docker"
    echo "  Linux: sudo systemctl start docker"
    exit 1
fi

echo "✅ Docker está rodando"
echo ""

# Verifica se há conflito de porta
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo "⚠️  Porta 3000 está em uso"
    echo ""
    read -p "Deseja parar o processo na porta 3000? (s/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[SsYy]$ ]]; then
        lsof -ti:3000 | xargs kill -9 2>/dev/null
        echo "✅ Porta liberada"
        echo ""
    else
        echo "❌ Não é possível iniciar com a porta ocupada"
        exit 1
    fi
fi

# Build da imagem
echo "🔨 Fazendo build da imagem..."
docker compose build

if [ $? -ne 0 ]; then
    echo "❌ Erro no build"
    exit 1
fi

echo ""
echo "✅ Build concluído"
echo ""

# Inicia os containers
echo "🚀 Iniciando containers..."
docker compose up -d

if [ $? -ne 0 ]; then
    echo "❌ Erro ao iniciar containers"
    exit 1
fi

echo ""
echo "✅ Container iniciado com sucesso!"
echo ""

# Aguarda a API inicializar
echo "⏳ Aguardando API inicializar..."
sleep 3

# Testa a API
echo ""
echo "🧪 Testando API..."
if curl -s http://localhost:3000/ > /dev/null; then
    echo "✅ API está respondendo!"
    echo ""
    echo "📡 Endpoints disponíveis:"
    echo "   - http://localhost:3000/"
    echo "   - http://localhost:3000/api/v1/alerts"
    echo "   - http://localhost:3000/api/v1/trip-updates"
    echo "   - http://localhost:3000/api/v1/vehicle-positions"
    echo ""
    echo "📊 Ver logs:"
    echo "   docker compose logs -f"
    echo ""
    echo "🛑 Parar:"
    echo "   docker compose down"
else
    echo "⚠️  API não está respondendo ainda"
    echo ""
    echo "Verifique os logs com:"
    echo "   docker compose logs -f"
fi

echo ""
echo "========================================"

