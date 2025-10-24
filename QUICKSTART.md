# 🚀 Guia Rápido - API GTFS-realtime

## Instalação e Execução

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar a API
npm start

# 3. (Opcional) Modo desenvolvimento com auto-reload
npm run dev
```

## Testar a API

```bash
# Rodar todos os testes automatizados
./test-api.sh

# Ou testar manualmente cada endpoint:
curl http://localhost:3000/
curl http://localhost:3000/api/v1/alerts
curl http://localhost:3000/api/v1/trip-updates
curl http://localhost:3000/api/v1/vehicle-positions
```

## Estrutura de Arquivos

```
gtfs-api/
├── src/
│   ├── config/
│   │   └── index.js              # Configurações e env vars
│   ├── services/
│   │   └── gtfsService.js        # Lógica de busca GTFS
│   ├── routes/
│   │   └── gtfsRoutes.js         # Definição das rotas
│   └── index.js                  # Servidor Express
├── .env                          # Variáveis de ambiente
├── package.json                  # Dependências
├── README.md                     # Documentação completa
├── EXEMPLOS.md                   # Exemplos de uso
├── QUICKSTART.md                 # Este arquivo
└── test-api.sh                   # Script de testes
```

## Endpoints Disponíveis

| Endpoint | Descrição | Dados Retornados |
|----------|-----------|------------------|
| `GET /` | Info da API | Informações básicas e lista de endpoints |
| `GET /api/v1/alerts` | Alertas | ~100-150 alertas de serviço |
| `GET /api/v1/trip-updates` | Viagens | ~1000-2000 atualizações de viagens |
| `GET /api/v1/vehicle-positions` | Veículos | ~500-700 posições GPS de veículos |

## Configuração

Edite o arquivo `.env` para alterar as URLs ou porta:

```env
MBTA_ALERTS_URL=https://cdn.mbta.com/realtime/Alerts.pb
MBTA_TRIP_UPDATES_URL=https://cdn.mbta.com/realtime/TripUpdates.pb
MBTA_VEHICLE_POSITIONS_URL=https://cdn.mbta.com/realtime/VehiclePositions.pb
PORT=3000
```

## Tecnologias Utilizadas

- **Express.js** - Framework web
- **node-fetch** - Requisições HTTP
- **pbf** - Parser de Protocol Buffers
- **gtfs-realtime-bindings** - Decodificação GTFS
- **dotenv** - Gerenciamento de variáveis de ambiente

## Links Úteis

- [Documentação GTFS-realtime](https://gtfs.org/realtime/)
- [API do MBTA](https://www.mbta.com/developers/gtfs-realtime)
- [Especificação Protocol Buffers](https://developers.google.com/protocol-buffers)

## Troubleshooting

### Porta 3000 já está em uso
```bash
# Mude a porta no arquivo .env
PORT=3001
```

### Erro de permissão npm
```bash
# Se tiver problemas com cache do npm
sudo chown -R $(whoami) ~/.npm
```

### API não responde
```bash
# Verifique se o servidor está rodando
ps aux | grep node

# Reinicie o servidor
npm start
```

## Próximos Passos

1. ✅ API está funcionando
2. 📝 Consulte `EXEMPLOS.md` para ver casos de uso detalhados
3. 🔧 Personalize conforme sua necessidade
4. 🚀 Deploy em produção (considere usar PM2, Docker, etc.)

## Exemplo Rápido em Python

```python
import requests

# Obter posições dos veículos
response = requests.get('http://localhost:3000/api/v1/vehicle-positions')
data = response.json()

print(f"Total de veículos ativos: {data['count']}")

# Mostrar primeiros 5 veículos
for item in data['data'][:5]:
    v = item['vehicle']
    print(f"Veículo {v['vehicle']['label']} na rota {v['trip']['routeId']}")
    print(f"  📍 {v['position']['latitude']:.4f}, {v['position']['longitude']:.4f}")
```

## Exemplo Rápido em JavaScript

```javascript
// Obter alertas
fetch('http://localhost:3000/api/v1/alerts')
  .then(res => res.json())
  .then(data => {
    console.log(`Total de alertas: ${data.count}`);
    
    // Mostrar primeiro alerta
    const alert = data.data[0];
    console.log(alert.alert.headerText.translation[0].text);
  });
```

