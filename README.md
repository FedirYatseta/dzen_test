# Dzen

An orders and products catalog. The React client talks to a server that serves the catalog, sign-in, and the session counter.

## What it does

- Sign in with an email and a password. The password can be shown, and an invalid email is not submitted.
- The interface has three languages: RU, UA, and EN. The language and the token are stored in the browser.
- The top bar shows the current date and time and the number of open sessions.
- **Dashboard**: order totals in US dollars and hryvnia, a map of the order cities, and a diagram of each order linked to its products.
- **Orders**: the list opens beside the products of the selected order and can be closed. Each date is shown in two formats, and each total is shown in two currencies. Deleting an order asks for confirmation and removes that order together with its products.
- **Products**: the list is filtered by one type. The chosen type is remembered.
- The app can be installed as a PWA.

Demo sign-in: `admin@inventory.test` / `inventory`.

## Local setup

Node.js 22+ is required, and the client and the API run in two terminals.

```bash
npm install
```

Windows: `copy .env.example .env`. macOS and Linux: `cp .env.example .env`.

```bash
npm run server
```

```bash
npm run dev
```

Client: http://localhost:5173. API and socket: http://localhost:3001.

The catalog lives in the API process memory. Restarting `npm run server` brings back 3 orders and 6 products.

## Checks

```bash
npm test
npm run lint
npm run build
```

## Docker

The image builds the client and serves it together with the API on one port.

```bash
docker build -t dzen .
docker run --rm -p 3001:3001 dzen
```

Open http://localhost:3001. The sign-in is the same.

## Database schema

`db/schema.sql` describes the same orders, products, and prices. The running API still keeps the catalog in memory and does not connect to MySQL.

The current MySQL Workbench has no model or diagram menu. On the connected `dzen@127.0.0.1:3307` session, refresh Schemas and expand `dzen`: `orders`, `products`, and `product_prices`.

`db/schema.sql` is for an empty MySQL 8 server. Running it again fails, because the tables and seed rows already exist.
