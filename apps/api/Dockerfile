FROM node:20-alpine AS base

WORKDIR /app
COPY package*.json ./
COPY apps/api/package*.json ./apps/api/
COPY packages/database/package*.json ./packages/database/
COPY packages/shared/package*.json ./packages/shared/

RUN npm install --workspace=@nagarseva/api

COPY packages/database ./packages/database
COPY packages/shared ./packages/shared
COPY apps/api ./apps/api

RUN npm run generate --workspace=@nagarseva/database
RUN npm run build --workspace=@nagarseva/api

EXPOSE 3001
CMD ["node", "apps/api/dist/main.js"]
