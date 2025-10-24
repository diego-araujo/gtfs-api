# API GTFS-realtime do MBTA

API simples em Express.js para ler e processar feeds GTFS-realtime do MBTA (Massachusetts Bay Transportation Authority).

## 🚀 Características

- Lê 3 feeds GTFS-realtime do MBTA: Alerts, Trip Updates e Vehicle Positions
- URLs configuráveis via variáveis de ambiente
- Decodifica dados Protobuf automaticamente
- Retorna dados formatados em JSON
- Estrutura organizada e escalável
- **🐳 Suporte Docker completo** (desenvolvimento e produção)

## 📋 Pré-requisitos

### Execução Local (Node.js)
- Node.js 18+ (com suporte a ES Modules)
- npm ou yarn

### Execução com Docker (Recomendado)
- Docker 20.10+
- Docker Compose 2.0+

## 🐳 Início Rápido com Docker

A maneira mais fácil de executar a API é usando Docker:

```bash
# Opção 1: Script automatizado
./docker-start.sh

# Opção 2: Comandos npm
npm run docker:start

# Opção 3: Docker Compose direto
docker compose up -d
```

**Testar a API:**
```bash
./docker-test.sh
# ou
npm run docker:test
```

**Ver logs:**
```bash
docker compose logs -f
```

**Parar:**
```bash
docker compose down
```

📚 **Documentação completa Docker:** Veja [DOCKER.md](DOCKER.md) para mais detalhes

---

## 🔧 Instalação Local (Node.js)

1. Clone o repositório ou navegue até a pasta do projeto

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:

Crie um arquivo `.env` na raiz do projeto (ou use o `.env.example` como template):

```env
MBTA_ALERTS_URL=https://cdn.mbta.com/realtime/Alerts.pb
MBTA_TRIP_UPDATES_URL=https://cdn.mbta.com/realtime/TripUpdates.pb
MBTA_VEHICLE_POSITIONS_URL=https://cdn.mbta.com/realtime/VehiclePositions.pb
PORT=3000
```

## 🏃 Executando a aplicação

### Modo de produção:
```bash
npm start
```

### Modo de desenvolvimento (com auto-reload):
```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3000`

## 📡 Endpoints da API

### GET /
Retorna informações sobre a API e lista de endpoints disponíveis.

**Resposta:**
```json
{
  "message": "API GTFS-realtime do MBTA",
  "version": "1.0.0",
  "endpoints": [
    "GET /api/v1/alerts",
    "GET /api/v1/trip-updates",
    "GET /api/v1/vehicle-positions"
  ]
}
```

### GET /api/v1/alerts
Retorna alertas de serviço do MBTA.

**Resposta de sucesso:**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "id": "alert_id",
      "alert": {
        "activePeriod": [...],
        "informedEntity": [...],
        "cause": "...",
        "effect": "...",
        "headerText": {...},
        "descriptionText": {...}
      }
    }
  ]
}
```

### GET /api/v1/trip-updates
Retorna atualizações de viagens em tempo real.

**Resposta de sucesso:**
```json
{
  "success": true,
  "count": 150,
  "data": [
    {
      "id": "trip_id",
      "tripUpdate": {
        "trip": {...},
        "vehicle": {...},
        "stopTimeUpdate": [...],
        "timestamp": "...",
        "delay": 60
      }
    }
  ]
}
```

### GET /api/v1/vehicle-positions
Retorna posições dos veículos em tempo real.

**Resposta de sucesso:**
```json
{
  "success": true,
  "count": 200,
  "data": [
    {
      "id": "vehicle_id",
      "vehicle": {
        "trip": {...},
        "vehicle": {...},
        "position": {
          "latitude": 42.3601,
          "longitude": -71.0589
        },
        "currentStopSequence": 10,
        "stopId": "...",
        "currentStatus": "...",
        "timestamp": "..."
      }
    }
  ]
}
```

## 🛠️ Estrutura do Projeto

```
gtfs-api/
├── src/
│   ├── config/
│   │   └── index.js          # Configurações e variáveis de ambiente
│   ├── services/
│   │   └── gtfsService.js    # Lógica de busca e processamento GTFS
│   ├── routes/
│   │   └── gtfsRoutes.js     # Definição das rotas da API
│   └── index.js              # Ponto de entrada da aplicação
├── .env                       # Variáveis de ambiente (não versionado)
├── .env.example              # Template de variáveis de ambiente
├── .gitignore
├── package.json
└── README.md
```

## 📦 Dependências

- **express**: Framework web para Node.js
- **pbf**: Parser de Protocol Buffers
- **gtfs-realtime-bindings**: Bindings oficiais para GTFS-realtime
- **dotenv**: Gerenciamento de variáveis de ambiente

## 🔐 Segurança

- As URLs dos feeds são configuráveis via variáveis de ambiente
- Nenhuma URL está hardcoded no código
- O arquivo `.env` está no `.gitignore` para não vazar credenciais

## 📝 Notas

- Os feeds são buscados em tempo real a cada requisição
- Um parâmetro de cache bust é adicionado às URLs para evitar cache
- Tratamento de erros implementado em todos os endpoints

## 🤝 Contribuindo

Sinta-se à vontade para abrir issues ou pull requests para melhorias.

## 📄 Licença

ISC

