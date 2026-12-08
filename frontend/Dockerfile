# Frontend Dockerfile (Next.js)

# Builder stage
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# Build the Next.js app
RUN npm run build

# Runner stage
FROM node:20-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production

# Copy package.json for runtime deps
COPY --from=builder /app/package*.json ./
RUN npm ci --omit=dev

# Copy built assets and needed files
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.mjs ./next.config.mjs
COPY --from=builder /app/src ./src

# If an .env.local exists, it will be picked up at build or runtime via docker-compose

EXPOSE 3000

CMD ["npm", "start"]
