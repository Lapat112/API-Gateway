FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3000
EXPOSE 8001
EXPOSE 8002
EXPOSE 8003

CMD ["sh", "-c", "npm run APIgateway & npm run dev -- --hostname 0.0.0.0 & wait"]