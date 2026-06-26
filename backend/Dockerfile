FROM node:22-alpine
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY tsconfig.json ./
COPY src ./src
COPY __tests__ ./__tests__

EXPOSE 3001
CMD ["npm", "run", "dev"]