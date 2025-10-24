# 🚀 Referência Rápida de Comandos

Comandos mais utilizados para trabalhar com a API GTFS-realtime.

---

## 🐳 Docker (Recomendado)

### Início Rápido

```bash
# Iniciar tudo automaticamente
./docker-start.sh

# Ou com npm
npm run docker:start
```

### Build

```bash
# Build normal
docker compose build

# Build sem cache (força rebuild)
docker compose build --no-cache

# Via npm
npm run docker:build
```

### Iniciar/Parar

```bash
# Iniciar
docker compose up -d
npm run docker:up

# Parar
docker compose down
npm run docker:down

# Reiniciar
docker compose restart

# Parar e limpar tudo
docker compose down -v --rmi all
```

### Logs e Monitoramento

```bash
# Ver logs em tempo real
docker compose logs -f
npm run docker:logs

# Últimas 50 linhas
docker compose logs --tail=50

# Status dos containers
docker compose ps

# Uso de recursos
docker stats gtfs-api
```


### Debug

```bash
# Acessar shell do container
docker compose exec gtfs-api sh

# Ver variáveis de ambiente
docker compose exec gtfs-api env

# Inspecionar container
docker inspect gtfs-api

# Health check status
docker inspect --format='{{json .State.Health}}' gtfs-api
```

---

## 💻 Node.js Local

### Instalação

```bash
# Instalar dependências
npm install

# Instalar dependências de produção apenas
npm install --production
```

### Execução

```bash
# Modo produção
npm start
node src/index.js

# Modo desenvolvimento (hot-reload)
npm run dev
```

### Testes

```bash
# Rodar testes
npm test
./test-api.sh
```

---

## 🧪 Testando a API

### Docker

```bash
# Script de teste completo
./docker-test.sh
npm run docker:test
```

### Local

```bash
# Script de teste
./test-api.sh
npm test
```

### Manual com curl

```bash
# Info da API
curl http://localhost:3000/

# Alertas
curl http://localhost:3000/api/v1/alerts

# Trip Updates
curl http://localhost:3000/api/v1/trip-updates

# Vehicle Positions
curl http://localhost:3000/api/v1/vehicle-positions

# Com formatação JSON (requer jq)
curl -s http://localhost:3000/api/v1/alerts | jq

# Contar registros
curl -s http://localhost:3000/api/v1/alerts | jq '.count'

# Salvar em arquivo
curl http://localhost:3000/api/v1/alerts > alerts.json
```

### Com httpie (alternativa ao curl)

```bash
# Instalar httpie
brew install httpie  # macOS
pip install httpie   # Python

# Usar
http localhost:3000/
http localhost:3000/api/v1/alerts
```

---

## 🔧 Configuração

### Variáveis de Ambiente

```bash
# Editar docker-compose.yml
nano docker-compose.yml

# Ou criar arquivo .env (para Node.js local)
cat > .env << EOF
PORT=3000
MBTA_ALERTS_URL=https://cdn.mbta.com/realtime/Alerts.pb
MBTA_TRIP_UPDATES_URL=https://cdn.mbta.com/realtime/TripUpdates.pb
MBTA_VEHICLE_POSITIONS_URL=https://cdn.mbta.com/realtime/VehiclePositions.pb
EOF
```

### Mudar Porta

```bash
# No docker-compose.yml
ports:
  - "8080:3000"  # Host:Container

# Ou na variável de ambiente
environment:
  - PORT=3000
```

---

## 🛠️ Troubleshooting

### Porta em Uso

```bash
# Descobrir processo usando porta 3000
lsof -i :3000
lsof -ti:3000

# Matar processo
lsof -ti:3000 | xargs kill -9
```

### Docker não Inicia

```bash
# Verificar se Docker está rodando
docker info

# Iniciar Docker (macOS)
open -a Docker

# Iniciar Docker (Linux)
sudo systemctl start docker

# Ver logs de erro
docker compose logs gtfs-api
```

### Rebuild Completo

```bash
# Parar tudo
docker compose down -v

# Remover imagens antigas
docker rmi gtfs-api-gtfs-api

# Rebuild do zero
docker compose build --no-cache
docker compose up -d
```

### Limpar Docker

```bash
# Ver uso de espaço
docker system df

# Limpar containers parados
docker container prune

# Limpar imagens não usadas
docker image prune

# Limpar volumes não usados
docker volume prune

# Limpar tudo (CUIDADO!)
docker system prune -a --volumes
```

### Problemas de Rede

```bash
# Remover rede
docker network rm gtfs-api_gtfs-network

# Reiniciar Docker
# macOS
killall Docker && open /Applications/Docker.app

# Linux
sudo systemctl restart docker
```

---

## 📊 Monitoramento

### Ver Uso de Recursos

```bash
# Stats em tempo real
docker stats

# Stats de um container específico
docker stats gtfs-api

# Uso de memória
docker stats --no-stream --format "table {{.Name}}\t{{.MemUsage}}"

# Uso de CPU
docker stats --no-stream --format "table {{.Name}}\t{{.CPUPerc}}"
```

### Health Check

```bash
# Status de saúde
docker inspect --format='{{json .State.Health}}' gtfs-api | jq

# Verificar se está saudável
docker inspect --format='{{.State.Health.Status}}' gtfs-api
```

---

## 📦 Deploy

### Build para Produção

```bash
# Tag da imagem
docker tag gtfs-api:latest seu-registry/gtfs-api:latest

# Push para registry
docker push seu-registry/gtfs-api:latest
```

### Docker Hub

```bash
# Login
docker login

# Tag
docker tag gtfs-api:latest seu-usuario/gtfs-api:latest

# Push
docker push seu-usuario/gtfs-api:latest
```

---

## 🔄 Git

### Comandos Úteis

```bash
# Status
git status

# Adicionar arquivos
git add .

# Commit
git commit -m "Adiciona suporte Docker"

# Push
git push origin main

# Ver histórico
git log --oneline

# Criar branch
git checkout -b feature/nova-feature

# Merge
git checkout main
git merge feature/nova-feature
```

---

## 📝 Arquivos Importantes

```bash
# Ver conteúdo dos arquivos principais
cat README.md              # Documentação principal
cat DOCKER.md              # Guia Docker
cat EXEMPLOS.md            # Exemplos de uso
cat QUICKSTART.md          # Início rápido
cat RESUMO.md              # Resumo do projeto
cat COMANDOS.md            # Este arquivo

# Ver código fonte
cat src/index.js           # Servidor Express
cat src/config/index.js    # Configurações
cat src/services/gtfsService.js  # Lógica GTFS
cat src/routes/gtfsRoutes.js     # Rotas

# Ver configurações
cat package.json           # Dependências e scripts
cat Dockerfile             # Imagem de produção
cat docker-compose.yml     # Configuração Docker
```

---

## 🚀 Fluxo de Trabalho Típico

### Desenvolvimento

```bash
# 1. Iniciar em modo desenvolvimento
docker compose -f docker-compose.dev.yml up -d

# 2. Ver logs
docker compose -f docker-compose.dev.yml logs -f

# 3. Editar código (hot-reload automático)
nano src/services/gtfsService.js

# 4. Testar
./docker-test.sh

# 5. Parar quando terminar
docker compose -f docker-compose.dev.yml down
```

### Produção

```bash
# 1. Build
docker compose build

# 2. Iniciar
docker compose up -d

# 3. Verificar status
docker compose ps

# 4. Ver logs
docker compose logs -f

# 5. Testar
./docker-test.sh

# 6. Monitorar
docker stats gtfs-api
```

---

## 💡 Dicas Rápidas

```bash
# Ver apenas erros nos logs
docker compose logs | grep -i error

# Seguir logs de um endpoint específico
docker compose logs -f | grep "GET /api"

# Reiniciar rapidamente
docker compose restart gtfs-api

# Atualizar código sem rebuild
docker compose down && docker compose up -d

# Ver todas as imagens Docker
docker images

# Ver todos os containers
docker ps -a

# Backup de volume
docker run --rm -v gtfs-api_data:/data -v $(pwd):/backup alpine tar czf /backup/backup.tar.gz /data
```

---

## 📚 Documentação

Para mais detalhes, consulte:

- **[README.md](README.md)** - Documentação completa
- **[DOCKER.md](DOCKER.md)** - Guia Docker detalhado
- **[EXEMPLOS.md](EXEMPLOS.md)** - Exemplos de uso
- **[QUICKSTART.md](QUICKSTART.md)** - Início rápido
- **[RESUMO.md](RESUMO.md)** - Resumo do projeto

---

## 🆘 Ajuda

```bash
# Ajuda do Docker
docker --help
docker compose --help

# Ajuda do npm
npm help

# Ver versões
node --version
npm --version
docker --version
docker compose version
```

---

**💡 Dica:** Salve este arquivo como favorito para referência rápida!

