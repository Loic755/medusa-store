# ─── Medusa Backend — Multi-stage production build ──────────
# Build en tiempo de imagen → startup instantáneo
# ─────────────────────────────────────────────────────────────

# ─── Stage 1: Dependencies ──────────────────────────────────
FROM node:20-alpine AS deps
WORKDIR /app
RUN apk add --no-cache curl python3 make g++

COPY package.json ./
RUN npm install

# ─── Stage 2: Build ─────────────────────────────────────────
FROM node:20-alpine AS builder
WORKDIR /app
RUN apk add --no-cache curl python3 make g++

COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/package.json ./
COPY medusa-config.js ./

RUN npx medusa build

# ─── Stage 3: Production runner ─────────────────────────────
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

RUN apk add --no-cache curl

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./
COPY --from=builder /app/medusa-config.js ./

EXPOSE 9000

COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

ENTRYPOINT ["/entrypoint.sh"]
CMD ["npm", "run", "start"]
