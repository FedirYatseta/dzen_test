const listFrom = (value) =>
  value.split(',').map((item) => item.trim()).filter(Boolean)

export const config = {
  host: process.env.SOCKET_HOST ?? '0.0.0.0',
  port: Number(process.env.PORT ?? process.env.SOCKET_PORT ?? 3001),
  clientOrigins: listFrom(
    process.env.CLIENT_ORIGIN ?? 'http://localhost:5173,http://127.0.0.1:5173',
  ),
  jwtSecret: process.env.JWT_SECRET ?? 'inventory-dev-secret',
  authUsername: process.env.AUTH_USERNAME ?? 'admin@inventory.test',
  authPassword: process.env.AUTH_PASSWORD ?? 'inventory',
}
