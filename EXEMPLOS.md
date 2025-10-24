# Exemplos de Uso da API GTFS-realtime

## 🚀 Iniciando a API

```bash
npm start
```

A API estará disponível em `http://localhost:3000`

## 📡 Testando os Endpoints

### 1. Endpoint Raiz (Informações da API)

```bash
curl http://localhost:3000/
```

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

---

### 2. Alertas de Serviço (`/api/v1/alerts`)

Retorna alertas sobre interrupções, atrasos e mudanças no serviço.

```bash
curl http://localhost:3000/api/v1/alerts
```

**Exemplo de Resposta:**
```json
{
  "success": true,
  "count": 109,
  "data": [
    {
      "id": "390223",
      "alert": {
        "activePeriod": [
          {
            "start": "1621976880"
          }
        ],
        "informedEntity": [
          {
            "routeId": "743",
            "stopId": "74612"
          }
        ],
        "cause": 9,
        "effect": 11,
        "headerText": {
          "translation": [
            {
              "text": "Courthouse Escalator 415 unavailable...",
              "language": "en"
            }
          ]
        },
        "descriptionText": {
          "translation": [
            {
              "text": "",
              "language": "en"
            }
          ]
        }
      }
    }
  ]
}
```

**Campos importantes:**
- `id`: ID único do alerta
- `activePeriod`: Período em que o alerta está ativo
- `informedEntity`: Rotas/paradas afetadas
- `cause`: Causa do alerta (código numérico)
- `effect`: Efeito do alerta (código numérico)
- `headerText`: Texto resumido do alerta
- `descriptionText`: Descrição detalhada

---

### 3. Atualizações de Viagens (`/api/v1/trip-updates`)

Retorna informações em tempo real sobre viagens, incluindo atrasos e horários atualizados.

```bash
curl http://localhost:3000/api/v1/trip-updates
```

**Exemplo de Resposta:**
```json
{
  "success": true,
  "count": 1493,
  "data": [
    {
      "id": "72013959",
      "tripUpdate": {
        "trip": {
          "tripId": "72013959",
          "startTime": "13:41:00",
          "startDate": "20251024",
          "routeId": "16",
          "directionId": 0
        },
        "vehicle": null,
        "stopTimeUpdate": [
          {
            "stopSequence": 1,
            "departure": {
              "time": "1761327660",
              "uncertainty": 300
            },
            "stopId": "13"
          },
          {
            "stopSequence": 2,
            "arrival": {
              "time": "1761327791",
              "uncertainty": 300
            },
            "departure": {
              "time": "1761327791",
              "uncertainty": 300
            },
            "stopId": "2905"
          }
        ],
        "timestamp": null,
        "delay": null
      }
    }
  ]
}
```

**Campos importantes:**
- `tripId`: ID da viagem
- `routeId`: ID da rota
- `directionId`: Direção da viagem (0 ou 1)
- `stopTimeUpdate`: Atualizações de horários por parada
- `delay`: Atraso em segundos (se disponível)

---

### 4. Posições de Veículos (`/api/v1/vehicle-positions`)

Retorna a localização GPS em tempo real dos veículos.

```bash
curl http://localhost:3000/api/v1/vehicle-positions
```

**Exemplo de Resposta:**
```json
{
  "success": true,
  "count": 548,
  "data": [
    {
      "id": "y2067",
      "vehicle": {
        "trip": {
          "tripId": "71696145",
          "startTime": "12:40:00",
          "startDate": "20251024",
          "routeId": "70",
          "directionId": 1
        },
        "vehicle": {
          "id": "y2067",
          "label": "2067"
        },
        "position": {
          "latitude": 42.36250686645508,
          "longitude": -71.15415954589844
        },
        "currentStopSequence": 26,
        "stopId": "1442",
        "currentStatus": 2,
        "timestamp": {
          "low": 1761325536,
          "high": 0,
          "unsigned": true
        },
        "congestionLevel": 0,
        "occupancyStatus": 2
      }
    }
  ]
}
```

**Campos importantes:**
- `vehicle.id`: ID do veículo
- `vehicle.label`: Número/etiqueta do veículo
- `position.latitude`: Latitude GPS
- `position.longitude`: Longitude GPS
- `position.bearing`: Direção (se disponível)
- `currentStopSequence`: Sequência da parada atual
- `stopId`: ID da parada atual/próxima
- `currentStatus`: Status atual (0=chegando, 1=parado, 2=em trânsito)
- `occupancyStatus`: Nível de ocupação do veículo

---

## 🧪 Testes com cURL

### Formatando a resposta com jq (se instalado)

```bash
curl -s http://localhost:3000/api/v1/alerts | jq
```

### Salvando resposta em arquivo

```bash
curl http://localhost:3000/api/v1/vehicle-positions > vehicles.json
```

### Contando registros

```bash
curl -s http://localhost:3000/api/v1/trip-updates | jq '.count'
```

---

## 📝 Usando em JavaScript/Node.js

### Exemplo com fetch (Node 18+)

```javascript
async function getVehiclePositions() {
  try {
    const response = await fetch('http://localhost:3000/api/v1/vehicle-positions');
    const data = await response.json();
    
    console.log(`Total de veículos: ${data.count}`);
    
    data.data.forEach(item => {
      const vehicle = item.vehicle;
      console.log(`Veículo ${vehicle.vehicle.label}:`);
      console.log(`  Posição: ${vehicle.position.latitude}, ${vehicle.position.longitude}`);
      console.log(`  Rota: ${vehicle.trip.routeId}`);
    });
  } catch (error) {
    console.error('Erro:', error);
  }
}

getVehiclePositions();
```

### Exemplo com axios

```javascript
const axios = require('axios');

axios.get('http://localhost:3000/api/v1/alerts')
  .then(response => {
    console.log(`Total de alertas: ${response.data.count}`);
    response.data.data.forEach(alert => {
      console.log(`Alerta: ${alert.alert.headerText.translation[0].text}`);
    });
  })
  .catch(error => {
    console.error('Erro:', error);
  });
```

---

## 🌐 Usando em Python

```python
import requests

# Obter posições de veículos
response = requests.get('http://localhost:3000/api/v1/vehicle-positions')
data = response.json()

print(f"Total de veículos: {data['count']}")

for item in data['data']:
    vehicle = item['vehicle']
    print(f"Veículo {vehicle['vehicle']['label']}:")
    print(f"  Lat: {vehicle['position']['latitude']}")
    print(f"  Lng: {vehicle['position']['longitude']}")
    print(f"  Rota: {vehicle['trip']['routeId']}")
```

---

## 📊 Estatísticas dos Dados (Exemplo de Teste)

```
✅ GET /api/v1/alerts - 109 alertas
✅ GET /api/v1/trip-updates - 1493 atualizações de viagens
✅ GET /api/v1/vehicle-positions - 548 posições de veículos
```

---

## ⚠️ Notas Importantes

1. **Cache Bust**: A API adiciona automaticamente um parâmetro de timestamp às requisições para evitar cache dos feeds.

2. **Tempo Real**: Os dados são buscados diretamente do MBTA em tempo real a cada requisição.

3. **Rate Limiting**: Considere implementar cache local ou rate limiting se for fazer muitas requisições.

4. **Timestamps**: Os timestamps estão em formato Unix (segundos desde 1970-01-01).

5. **Códigos de Status**:
   - `currentStatus`: 0 (chegando), 1 (parado), 2 (em trânsito)
   - `occupancyStatus`: 0 (vazio), 1 (muitos assentos), 2 (poucos assentos), 3 (em pé disponível), 4 (só em pé), 5 (cheio), 6 (não aceita passageiros)

---

## 🔧 Configuração

Todas as URLs estão configuradas no arquivo `.env`:

```env
MBTA_ALERTS_URL=https://cdn.mbta.com/realtime/Alerts.pb
MBTA_TRIP_UPDATES_URL=https://cdn.mbta.com/realtime/TripUpdates.pb
MBTA_VEHICLE_POSITIONS_URL=https://cdn.mbta.com/realtime/VehiclePositions.pb
PORT=3000
```

