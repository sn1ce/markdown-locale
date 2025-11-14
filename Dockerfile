FROM node:20-alpine AS client-builder

WORKDIR /app/client
COPY client/package.json ./
RUN npm install
COPY client/ ./
RUN npm run build

FROM node:20-alpine

WORKDIR /app

COPY package.json ./
RUN npm install --omit=dev

COPY server.js ./
COPY --from=client-builder /app/client/dist ./client/dist

EXPOSE 8080

ENV CLIENT_BUILD_PATH=/app/client/dist

CMD ["node", "server.js"]
