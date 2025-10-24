# Usa imagem oficial do Node.js LTS (Long Term Support)
FROM node:18-alpine

# Define o diretório de trabalho
WORKDIR /app

# Copia os arquivos de dependências
COPY package*.json ./

# Instala as dependências
RUN npm ci --omit=dev || npm install --production

# Copia o código fonte
COPY src/ ./src/

# Expõe a porta da aplicação
EXPOSE 3000

# Define variáveis de ambiente padrão (podem ser sobrescritas)
ENV PORT=3000
ENV NODE_ENV=production

# Comando para iniciar a aplicação
CMD ["node", "src/index.js"]

