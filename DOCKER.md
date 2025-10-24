# 🐳 Guia Docker - API GTFS-realtime

Este guia explica como executar a API usando Docker e Docker Compose.

## 📋 Pré-requisitos

- Docker 20.10 ou superior
- Docker Compose 2.0 ou superior

Para verificar se estão instalados:
```bash
docker --version
docker-compose --version
```

## 🚀 Execução Rápida

```bash
# Iniciar a API
docker compose up -d

# Ver logs
docker compose logs -f

# Parar a API
docker compose down
```

A API estará disponível em `http://localhost:3000`


## 📦 Comandos Úteis

### Build e Execução

```bash
# Build da imagem
docker compose build

# Build sem cache (força rebuild completo)
docker compose build --no-cache

# Iniciar em foreground (ver logs diretamente)
docker compose up

# Iniciar em background
docker compose up -d

# Reiniciar os serviços
docker compose restart

# Parar os serviços
docker compose stop

# Parar e remover containers
docker compose down

# Parar e remover containers + volumes + imagens
docker compose down -v --rmi all
```

### Logs e Debugging

```bash
# Ver logs em tempo real
docker compose logs -f

# Ver logs de um serviço específico
docker compose logs -f gtfs-api

# Ver últimas 100 linhas dos logs
docker compose logs --tail=100

# Acessar o shell do container
docker compose exec gtfs-api sh

# Ver status dos containers
docker compose ps

# Inspecionar o container
docker inspect gtfs-api
```

### Health Check

```bash
# Verificar saúde do container
docker inspect --format='{{json .State.Health}}' gtfs-api | python3 -m json.tool

# Testar a API manualmente
curl http://localhost:3000/
curl http://localhost:3000/api/v1/alerts
```

## 🔧 Configuração

### Alterando Variáveis de Ambiente

Você pode alterar as configurações editando o arquivo `docker-compose.yml`:

```yaml
environment:
  - PORT=3000  # Altere a porta aqui
  - MBTA_ALERTS_URL=https://cdn.mbta.com/realtime/Alerts.pb
  - MBTA_TRIP_UPDATES_URL=https://cdn.mbta.com/realtime/TripUpdates.pb
  - MBTA_VEHICLE_POSITIONS_URL=https://cdn.mbta.com/realtime/VehiclePositions.pb
```

Ou usando um arquivo `.env`:

```bash
# Crie um arquivo .env na raiz
cat > .env << EOF
PORT=3000
MBTA_ALERTS_URL=https://cdn.mbta.com/realtime/Alerts.pb
MBTA_TRIP_UPDATES_URL=https://cdn.mbta.com/realtime/TripUpdates.pb
MBTA_VEHICLE_POSITIONS_URL=https://cdn.mbta.com/realtime/VehiclePositions.pb
EOF
```

E ajuste o `docker-compose.yml`:

```yaml
services:
  gtfs-api:
    env_file:
      - .env
```

### Alterando a Porta

Para mudar a porta exposta (ex: 8080):

```yaml
ports:
  - "8080:3000"  # Host:Container
```

## 📊 Estrutura dos Arquivos Docker

```
gtfs-api/
├── Dockerfile              # Imagem de produção (otimizada)
├── docker-compose.yml      # Configuração Docker Compose
└── .dockerignore           # Arquivos ignorados no build
```

## 🏗️ Detalhes do Dockerfile

### Dockerfile (Produção)

```dockerfile
FROM node:18-alpine         # Imagem leve baseada em Alpine Linux
WORKDIR /app                # Define diretório de trabalho
COPY package*.json ./       # Copia arquivos de dependências
RUN npm ci --only=production # Instala apenas deps de produção
COPY src/ ./src/            # Copia código fonte
EXPOSE 3000                 # Expõe porta 3000
CMD ["node", "src/index.js"] # Comando de inicialização
```

**Características:**
- Imagem Alpine (pequena e segura)
- Apenas dependências de produção
- Multi-stage não necessário (projeto simples)
- Tamanho aproximado: ~150MB


## 🧪 Testando a API no Docker

### Script de teste com Docker

```bash
# Aguardar API iniciar
sleep 5

# Testar endpoints
echo "Testando API no Docker..."
curl -s http://localhost:3000/ | python3 -m json.tool

# Testar alertas
curl -s http://localhost:3000/api/v1/alerts | \
  python3 -c "import sys, json; d=json.load(sys.stdin); print(f\"✅ Alertas: {d['count']}\")"

# Testar trip updates
curl -s http://localhost:3000/api/v1/trip-updates | \
  python3 -c "import sys, json; d=json.load(sys.stdin); print(f\"✅ Trip Updates: {d['count']}\")"

# Testar vehicle positions
curl -s http://localhost:3000/api/v1/vehicle-positions | \
  python3 -c "import sys, json; d=json.load(sys.stdin); print(f\"✅ Vehicle Positions: {d['count']}\")"
```

### Usando o script de teste existente

```bash
# Com a API rodando no Docker
./test-api.sh
```

## 🔒 Segurança

### Boas Práticas Implementadas

✅ Uso de imagem Alpine (menor superfície de ataque)  
✅ Usuário não-root (Node.js Alpine já usa usuário `node`)  
✅ Apenas dependências de produção na imagem final  
✅ `.dockerignore` para não copiar arquivos sensíveis  
✅ Health check configurado  
✅ Variáveis de ambiente externalizadas  

### Melhorias Adicionais (Opcional)

Para ambientes de produção real, considere:

1. **Usar usuário não-root explicitamente:**
```dockerfile
RUN addgroup -g 1001 -S nodejs && adduser -S nodejs -u 1001
USER nodejs
```

2. **Scan de vulnerabilidades:**
```bash
docker scan gtfs-api
```

3. **Multi-stage build (para projetos maiores):**
```dockerfile
FROM node:18-alpine AS builder
# ... build stage
FROM node:18-alpine AS runner
# ... runtime stage
```

## 🚀 Deploy em Produção

### Docker Swarm

```bash
docker stack deploy -c docker-compose.yml gtfs-stack
```

### Kubernetes

Gere manifests a partir do docker-compose:
```bash
kompose convert
```

### Cloud (AWS ECS, Google Cloud Run, Azure Container Apps)

Build e push para registry:
```bash
# Tag da imagem
docker tag gtfs-api:latest seu-registry/gtfs-api:latest

# Push para registry
docker push seu-registry/gtfs-api:latest
```

## 📈 Monitoramento

### Ver uso de recursos

```bash
# Stats em tempo real
docker stats gtfs-api

# Uso de espaço em disco
docker system df

# Limpar recursos não utilizados
docker system prune -a
```

## 🐛 Troubleshooting

### Container não inicia

```bash
# Ver logs detalhados
docker-compose logs gtfs-api

# Verificar status
docker-compose ps
```

### Porta já em uso

```bash
# Encontrar processo usando a porta 3000
lsof -i :3000

# Ou mudar a porta no docker-compose.yml
ports:
  - "3001:3000"
```

### Rebuild completo

```bash
# Parar tudo
docker-compose down -v

# Remover imagens antigas
docker rmi gtfs-api

# Build e start novamente
docker-compose up --build -d
```

### Problemas de rede

```bash
# Reiniciar Docker
# macOS
killall Docker && open /Applications/Docker.app

# Linux
sudo systemctl restart docker
```

## 📚 Recursos Adicionais

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Node.js Docker Best Practices](https://github.com/nodejs/docker-node/blob/main/docs/BestPractices.md)
- [Alpine Linux](https://alpinelinux.org/)

## 💡 Dicas

1. **Use cache de layers**: Copie `package.json` antes do código para aproveitar cache
2. **Multi-stage builds**: Para projetos maiores com build step
3. **Health checks**: Sempre configure para monitoramento
4. **Logs**: Use `docker-compose logs -f` para debug
5. **Volumes**: Para desenvolvimento, monte volumes para hot-reload
6. **.dockerignore**: Mantenha atualizado para builds mais rápidos

## ✅ Checklist de Produção

Antes de fazer deploy em produção:

- [ ] Variáveis de ambiente configuradas corretamente
- [ ] Health check funcionando
- [ ] Logs estruturados e centralizados
- [ ] Limites de recursos definidos (CPU/Memory)
- [ ] Backup e disaster recovery planejados
- [ ] Monitoramento e alertas configurados
- [ ] Testes de carga realizados
- [ ] Documentação atualizada

