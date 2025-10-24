#!/bin/bash

# Script de teste da API GTFS-realtime

echo "🧪 Testando API GTFS-realtime do MBTA"
echo "======================================"
echo ""

BASE_URL="http://localhost:3000"

# Verifica se a API está rodando
echo "📡 Verificando se a API está rodando..."
if curl -s "$BASE_URL/" > /dev/null; then
    echo "✅ API está online!"
else
    echo "❌ API não está respondendo. Inicie com 'npm start'"
    exit 1
fi

echo ""

# Testa endpoint raiz
echo "📍 Testando endpoint raiz (GET /)..."
curl -s "$BASE_URL/" | python3 -m json.tool | head -10
echo ""

# Testa alerts
echo "🚨 Testando alertas (GET /api/v1/alerts)..."
ALERTS_COUNT=$(curl -s "$BASE_URL/api/v1/alerts" | python3 -c "import sys, json; data=json.load(sys.stdin); print(data['count']) if data['success'] else print('ERRO')")
if [ "$ALERTS_COUNT" != "ERRO" ]; then
    echo "✅ Retornou $ALERTS_COUNT alertas"
else
    echo "❌ Erro ao buscar alertas"
fi
echo ""

# Testa trip updates
echo "🚌 Testando atualizações de viagens (GET /api/v1/trip-updates)..."
TRIPS_COUNT=$(curl -s "$BASE_URL/api/v1/trip-updates" | python3 -c "import sys, json; data=json.load(sys.stdin); print(data['count']) if data['success'] else print('ERRO')")
if [ "$TRIPS_COUNT" != "ERRO" ]; then
    echo "✅ Retornou $TRIPS_COUNT atualizações de viagens"
else
    echo "❌ Erro ao buscar trip updates"
fi
echo ""

# Testa vehicle positions
echo "🚇 Testando posições de veículos (GET /api/v1/vehicle-positions)..."
VEHICLES_COUNT=$(curl -s "$BASE_URL/api/v1/vehicle-positions" | python3 -c "import sys, json; data=json.load(sys.stdin); print(data['count']) if data['success'] else print('ERRO')")
if [ "$VEHICLES_COUNT" != "ERRO" ]; then
    echo "✅ Retornou $VEHICLES_COUNT posições de veículos"
else
    echo "❌ Erro ao buscar vehicle positions"
fi

echo ""
echo "======================================"
echo "✨ Testes concluídos!"
echo ""
echo "📊 Resumo:"
echo "   - Alertas: $ALERTS_COUNT"
echo "   - Atualizações de viagens: $TRIPS_COUNT"
echo "   - Posições de veículos: $VEHICLES_COUNT"

