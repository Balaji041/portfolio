FROM node:20-alpine
WORKDIR /app

COPY server/package*.json server/
COPY client/package*.json client/
RUN npm install --prefix server && npm install --prefix client

COPY server/ server/
COPY client/ client/
RUN npm run build --prefix client

ENV PORT=3000
EXPOSE 3000
WORKDIR /app/server
CMD ["node", "index.js"]
