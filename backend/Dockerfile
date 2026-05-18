FROM node:18-alpine

WORKDIR /app

COPY package*.txt .

RUN npm init -y && xargs npm install < package.txt

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
