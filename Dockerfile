FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY server ./server
COPY src/data ./src/data
COPY --from=build /app/dist ./dist
ENV SOCKET_HOST=0.0.0.0
ENV CLIENT_ORIGIN=http://localhost:3001
EXPOSE 3001
CMD ["node", "server/index.js"]
