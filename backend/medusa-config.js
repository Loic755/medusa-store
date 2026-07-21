// ─── Medusa Configuration ─────────────────────────────────
// Este archivo se sobreescribe vía volume mount desde el host
// (definido en docker-compose.yml, sección medusa-backend.volumes)
// ─────────────────────────────────────────────────────────

module.exports = {
  projectConfig: {
    database_url: process.env.DATABASE_URL,
    database_type: "postgres",
    database_extra: { ssl: false },
    redis_url: process.env.REDIS_URL,
    jwt_secret: process.env.JWT_SECRET,
    cookie_secret: process.env.COOKIE_SECRET,
    store_cors: process.env.STORE_CORS || "",
    admin_cors: process.env.ADMIN_CORS || "",
    http_compression: { enabled: true, level: 6 },
  },
  plugins: [],
};
