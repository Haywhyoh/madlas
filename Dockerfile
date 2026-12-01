ARG NODE_VERSION=22-bookworm-slim

FROM node:${NODE_VERSION} AS dependencies

WORKDIR /app

COPY package.json package-lock.json ./

RUN --mount=type=cache,target=/root/.npm \
    npm install --no-audit --no-fund --legacy-peer-deps

FROM node:${NODE_VERSION} AS builder

WORKDIR /app

COPY --from=dependencies /app/node_modules ./node_modules
COPY . .

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
# Dummy values for `next build` only — never put real secrets here.
# Runtime secrets are injected by docker-compose / the host.
ENV PAYLOAD_SECRET=build-only-not-used-at-runtime
ENV DATABASE_URL=file:./data/madlas.db

RUN mkdir -p data public/media \
  && npx payload generate:types \
  && npm run build

FROM node:${NODE_VERSION} AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
# Default SQLite path inside the container (override via compose if needed)
ENV DATABASE_URL=file:/app/data/madlas.db

COPY --from=builder --chown=node:node /app/public ./public

RUN mkdir -p .next data public/media && chown -R node:node .next data public/media

COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static

USER node

EXPOSE 3000

CMD ["node", "server.js"]
