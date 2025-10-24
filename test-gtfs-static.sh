#!/bin/bash

# Script de teste para rotas GTFS estáticas

echo "🧪 Testando API GTFS Estática do MBTA"
echo "======================================"
echo ""

BASE_URL="http://localhost:3000"

# Verifica se a API está rodando
echo "📡 Verificando se a API está rodando..."
if curl -s "$BASE_URL/" > /dev/null; then
    echo "✅ API está online!"
else
    echo "❌ API não está respondendo."
    echo ""
    echo "Inicie a API com:"
    echo "  ./docker-start.sh"
    echo "ou"
    echo "  docker compose up -d"
    exit 1
fi

echo ""

# Testa endpoint raiz
echo "📍 Testando endpoint raiz..."
curl -s "$BASE_URL/" | python3 -m json.tool | head -20
echo ""

# Testa informações GTFS
echo "📋 Testando informações GTFS..."
GTFS_INFO=$(curl -s "$BASE_URL/api/v1/gtfs/info")
if echo "$GTFS_INFO" | python3 -c "import sys, json; data=json.load(sys.stdin); print('✅ Info GTFS:', data['success'])" 2>/dev/null; then
    echo "✅ Informações GTFS obtidas com sucesso"
    echo "$GTFS_INFO" | python3 -c "import sys, json; data=json.load(sys.stdin); print('   Agência:', data['data']['agency']['agency_name'] if data['data']['agency'] else 'N/A')" 2>/dev/null
else
    echo "❌ Erro ao buscar informações GTFS"
fi
echo ""

# Testa rotas
echo "🚌 Testando rotas..."
ROUTES_COUNT=$(curl -s "$BASE_URL/api/v1/gtfs/routes" | python3 -c "import sys, json; data=json.load(sys.stdin); print(data['count']) if data.get('success') else print('ERRO')")
if [ "$ROUTES_COUNT" != "ERRO" ]; then
    echo "✅ Retornou $ROUTES_COUNT rotas"
    
    # Testa uma rota específica (primeira rota)
    FIRST_ROUTE=$(curl -s "$BASE_URL/api/v1/gtfs/routes" | python3 -c "import sys, json; data=json.load(sys.stdin); print(data['data'][0]['route_id']) if data.get('success') and data['data'] else print('')")
    if [ ! -z "$FIRST_ROUTE" ]; then
        echo "🔍 Testando rota específica: $FIRST_ROUTE"
        curl -s "$BASE_URL/api/v1/gtfs/routes/$FIRST_ROUTE" | python3 -c "import sys, json; data=json.load(sys.stdin); print('✅ Rota encontrada:', data['data']['route']['route_short_name'], '-', data['data']['route']['route_long_name']) if data.get('success') else print('❌ Rota não encontrada')" 2>/dev/null
    fi
else
    echo "❌ Erro ao buscar rotas"
fi
echo ""

# Testa paradas
echo "🚏 Testando paradas..."
STOPS_COUNT=$(curl -s "$BASE_URL/api/v1/gtfs/stops" | python3 -c "import sys, json; data=json.load(sys.stdin); print(data['count']) if data.get('success') else print('ERRO')")
if [ "$STOPS_COUNT" != "ERRO" ]; then
    echo "✅ Retornou $STOPS_COUNT paradas"
    
    # Testa uma parada específica (primeira parada)
    FIRST_STOP=$(curl -s "$BASE_URL/api/v1/gtfs/stops" | python3 -c "import sys, json; data=json.load(sys.stdin); print(data['data'][0]['stop_id']) if data.get('success') and data['data'] else print('')")
    if [ ! -z "$FIRST_STOP" ]; then
        echo "🔍 Testando parada específica: $FIRST_STOP"
        curl -s "$BASE_URL/api/v1/gtfs/stops/$FIRST_STOP" | python3 -c "import sys, json; data=json.load(sys.stdin); print('✅ Parada encontrada:', data['data']['stop']['stop_name']) if data.get('success') else print('❌ Parada não encontrada')" 2>/dev/null
    fi
else
    echo "❌ Erro ao buscar paradas"
fi
echo ""

# Testa viagens
echo "🚇 Testando viagens..."
TRIPS_COUNT=$(curl -s "$BASE_URL/api/v1/gtfs/trips" | python3 -c "import sys, json; data=json.load(sys.stdin); print(data['count']) if data.get('success') else print('ERRO')")
if [ "$TRIPS_COUNT" != "ERRO" ]; then
    echo "✅ Retornou $TRIPS_COUNT viagens"
else
    echo "❌ Erro ao buscar viagens"
fi
echo ""

# Testa horários de paradas
echo "⏰ Testando horários de paradas..."
STOP_TIMES_COUNT=$(curl -s "$BASE_URL/api/v1/gtfs/stop-times" | python3 -c "import sys, json; data=json.load(sys.stdin); print(data['count']) if data.get('success') else print('ERRO')")
if [ "$STOP_TIMES_COUNT" != "ERRO" ]; then
    echo "✅ Retornou $STOP_TIMES_COUNT horários de paradas"
else
    echo "❌ Erro ao buscar horários de paradas"
fi
echo ""

# Testa calendário
echo "📅 Testando calendário..."
CALENDAR_COUNT=$(curl -s "$BASE_URL/api/v1/gtfs/calendar" | python3 -c "import sys, json; data=json.load(sys.stdin); print(data['count']) if data.get('success') else print('ERRO')")
if [ "$CALENDAR_COUNT" != "ERRO" ]; then
    echo "✅ Retornou $CALENDAR_COUNT entradas de calendário"
else
    echo "❌ Erro ao buscar calendário"
fi
echo ""

# Testa agências
echo "🏢 Testando agências..."
AGENCIES_COUNT=$(curl -s "$BASE_URL/api/v1/gtfs/agencies" | python3 -c "import sys, json; data=json.load(sys.stdin); print(data['count']) if data.get('success') else print('ERRO')")
if [ "$AGENCIES_COUNT" != "ERRO" ]; then
    echo "✅ Retornou $AGENCIES_COUNT agências"
else
    echo "❌ Erro ao buscar agências"
fi

echo ""
echo "======================================"
echo "✨ Testes GTFS estático concluídos!"
echo ""
echo "📊 Resumo:"
echo "   - Informações GTFS: ✅"
echo "   - Rotas: $ROUTES_COUNT"
echo "   - Paradas: $STOPS_COUNT"
echo "   - Viagens: $TRIPS_COUNT"
echo "   - Horários: $STOP_TIMES_COUNT"
echo "   - Calendário: $CALENDAR_COUNT"
echo "   - Agências: $AGENCIES_COUNT"
echo ""
echo "📝 Ver logs do container:"
echo "   docker compose logs -f"
echo ""
echo "🔍 Status do container:"
docker compose ps
