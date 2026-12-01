ARG NODE_VERSION=22-bookworm-slim

# ── Build ────────────────────────────────────────────────────────────
FROM node:${NODE_VERSION} AS builder

WORKDIR /app

COPY package.json package-lock.json .npmrc ./

# Cache npm downloads across CI runs; keep install in this stage
# (avoids a separate 200MB+ COPY of node_modules between stages).
RUN --mount=type=cache,target=/root/.npm \
    npm ci --no-audit --no-fund

COPY . .

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
# Dummy values for `next build` only — runtime secrets come from compose.
ENV PAYLOAD_SECRET=build-only-not-used-at-runtime
ENV DATABASE_URL=file:./data/madlas.db

# payload-types.ts is committed — do not run generate:types in CI (it is slow/hangy).
RUN mkdir -p data public/media && npm run build

# ── Runtime ──────────────────────────────────────────────────────────
FROM node:${NODE_VERSION} AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
ENV DATABASE_URL=file:/app/data/madlas.db

COPY --from=builder --chown=node:node /app/public ./public

RUN mkdir -p .next data public/media && chown -R node:node .next data public/media

COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static

USER node

EXPOSE 3000

CMD ["node", "server.js"]
